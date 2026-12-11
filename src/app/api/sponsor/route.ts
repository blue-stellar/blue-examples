import { NextRequest, NextResponse } from 'next/server';
import {
  FeeBumpTransaction,
  Keypair,
  Networks,
  Transaction,
  TransactionBuilder,
} from '@stellar/stellar-sdk';
import { createFeeBumpTransaction } from '@blue-stellar/core';

/**
 * Fee-bump sponsorship relayer.
 *
 * Every setting comes from server environment variables; nothing in the request
 * can change the network, fee or submission endpoint. Without these limits anyone
 * could drain the sponsor account by sending expensive transactions.
 *
 *   STELLAR_SPONSOR_SECRET_KEY       funded account that pays fees (required)
 *   STELLAR_NETWORK                  testnet | mainnet
 *   STELLAR_SPONSOR_MAX_FEE          base fee per operation, stroops (default 500)
 *   STELLAR_SPONSOR_MAX_TOTAL_FEE    hard cap on the fee-bump fee incl. Soroban
 *                                    resource fee, stroops (default 10000000 = 1 XLM)
 *   STELLAR_SPONSOR_ALLOWED_ORIGINS  comma-separated origins allowed to call this
 *                                    route from a browser (default: same origin only)
 *   STELLAR_SPONSOR_API_KEY          if set, require `Authorization: Bearer <key>`
 *   STELLAR_SPONSOR_RATE_LIMIT       requests per minute per IP and per source
 *                                    account (default 10)
 */

const DEFAULT_BASE_FEE = '500';
const DEFAULT_MAX_TOTAL_FEE = 10_000_000n;
const DEFAULT_RATE_LIMIT = 10;
const RATE_WINDOW_MS = 60_000;

function networkPassphrase(): string {
  return process.env.STELLAR_NETWORK === 'mainnet' ? Networks.PUBLIC : Networks.TESTNET;
}

function allowedOrigins(): string[] {
  return (process.env.STELLAR_SPONSOR_ALLOWED_ORIGINS ?? '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);
}

/** CORS headers only for explicitly allowed origins; same-origin needs none. */
function corsHeaders(req: NextRequest): Record<string, string> {
  const origin = req.headers.get('origin');
  if (!origin || !allowedOrigins().includes(origin)) return {};
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    Vary: 'Origin',
  };
}

function isOriginAllowed(req: NextRequest): boolean {
  const origin = req.headers.get('origin');
  if (!origin) return true; // server-to-server; protect with STELLAR_SPONSOR_API_KEY
  return origin === req.nextUrl.origin || allowedOrigins().includes(origin);
}

function isAuthorized(req: NextRequest): boolean {
  const key = process.env.STELLAR_SPONSOR_API_KEY;
  if (!key) return true;
  return req.headers.get('authorization') === `Bearer ${key}`;
}

// Best-effort, per-instance limiter. On serverless platforms each instance keeps
// its own counters; use a shared store (e.g. Redis) for a hard guarantee.
const hits = new Map<string, number[]>();
function rateLimited(key: string): boolean {
  const limit = Number(process.env.STELLAR_SPONSOR_RATE_LIMIT) || DEFAULT_RATE_LIMIT;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 10_000) {
    for (const [k, times] of hits) if (times.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(k);
  }
  return recent.length > limit;
}

function clientIp(req: NextRequest): string {
  return req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || req.headers.get('x-real-ip') || 'unknown';
}

function json(req: NextRequest, body: unknown, status: number) {
  return NextResponse.json(body, { status, headers: corsHeaders(req) });
}

function loadSponsor(): Keypair | null {
  const secret = process.env.STELLAR_SPONSOR_SECRET_KEY || process.env.SPONSOR_SECRET_KEY;
  if (!secret) return null;
  try {
    return Keypair.fromSecret(secret);
  } catch {
    return null;
  }
}

export async function OPTIONS(req: NextRequest) {
  return new NextResponse(null, { status: 204, headers: corsHeaders(req) });
}

/**
 * GET /api/sponsor
 * Health check for the relayer.
 */
export async function GET(req: NextRequest) {
  const sponsor = loadSponsor();
  return json(
    req,
    {
      ready: !!sponsor,
      sponsorAccount: sponsor?.publicKey() ?? null,
      network: networkPassphrase() === Networks.PUBLIC ? 'mainnet' : 'testnet',
      networkPassphrase: networkPassphrase(),
      message: sponsor
        ? 'Fee bump sponsorship relayer is active.'
        : 'Sponsorship relayer requires a valid STELLAR_SPONSOR_SECRET_KEY.',
    },
    200
  );
}

/**
 * POST /api/sponsor
 * Body: { "innerTxXdr": "AAAA..." }  (a signed inner transaction)
 * Returns: { feeBumpTxXdr, sponsorAccount, fee }
 */
export async function POST(req: NextRequest) {
  if (!isOriginAllowed(req)) {
    return json(req, { error: 'Origin not allowed' }, 403);
  }
  if (!isAuthorized(req)) {
    return json(req, { error: 'Unauthorized' }, 401);
  }
  if (rateLimited(`ip:${clientIp(req)}`)) {
    return json(req, { error: 'Too many requests' }, 429);
  }

  const sponsor = loadSponsor();
  if (!sponsor) {
    return json(req, { error: 'Sponsor not configured' }, 503);
  }

  let body: { innerTxXdr?: unknown; transactionXdr?: unknown };
  try {
    body = await req.json();
  } catch {
    return json(req, { error: 'Invalid JSON request body' }, 400);
  }

  const rawXdr = body.innerTxXdr ?? body.transactionXdr;
  if (typeof rawXdr !== 'string' || rawXdr.length === 0 || rawXdr.length > 100_000) {
    return json(req, { error: 'Provide a signed "innerTxXdr" string.' }, 400);
  }

  const passphrase = networkPassphrase();
  let inner: Transaction;
  try {
    const parsed = TransactionBuilder.fromXDR(rawXdr, passphrase);
    if (parsed instanceof FeeBumpTransaction) {
      return json(req, { error: 'Send the inner transaction, not a fee-bump envelope.' }, 400);
    }
    inner = parsed;
  } catch {
    return json(req, { error: 'Could not parse transaction XDR for this network.' }, 400);
  }

  if (inner.signatures.length === 0) {
    return json(req, { error: 'Inner transaction must be signed.' }, 400);
  }
  if (inner.source === sponsor.publicKey()) {
    return json(req, { error: 'The sponsor account cannot be the transaction source.' }, 400);
  }
  if (rateLimited(`source:${inner.source}`)) {
    return json(req, { error: 'Too many requests for this account' }, 429);
  }

  let feeBumpTx: FeeBumpTransaction;
  try {
    feeBumpTx = createFeeBumpTransaction({
      innerTx: inner,
      sponsorKeypair: sponsor,
      fee: process.env.STELLAR_SPONSOR_MAX_FEE || DEFAULT_BASE_FEE,
      networkPassphrase: passphrase,
    });
  } catch (err: any) {
    return json(req, { error: 'Failed to construct fee bump transaction', details: err?.message }, 400);
  }

  const maxTotalFee = process.env.STELLAR_SPONSOR_MAX_TOTAL_FEE
    ? BigInt(process.env.STELLAR_SPONSOR_MAX_TOTAL_FEE)
    : DEFAULT_MAX_TOTAL_FEE;
  if (BigInt(feeBumpTx.fee) > maxTotalFee) {
    return json(
      req,
      { error: `Transaction fee ${feeBumpTx.fee} exceeds the sponsor limit of ${maxTotalFee} stroops.` },
      400
    );
  }

  return json(
    req,
    {
      success: true,
      feeBumpTxXdr: feeBumpTx.toXDR(),
      sponsorAccount: sponsor.publicKey(),
      fee: feeBumpTx.fee,
    },
    200
  );
}
