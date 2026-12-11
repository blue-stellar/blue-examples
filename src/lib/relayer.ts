import { NextRequest, NextResponse } from 'next/server';
import { Keypair, Networks } from '@stellar/stellar-sdk';

/**
 * Shared guards for server routes that spend the relayer account's XLM
 * (/api/sponsor, /api/deploy-account). Configuration is server-only:
 *
 *   STELLAR_SPONSOR_ALLOWED_ORIGINS  comma-separated browser origins (same origin always allowed)
 *   STELLAR_SPONSOR_API_KEY          if set, require `Authorization: Bearer <key>`
 *   STELLAR_SPONSOR_RATE_LIMIT       requests per minute per key (default 10)
 */

const DEFAULT_RATE_LIMIT = 10;
const RATE_WINDOW_MS = 60_000;

export function networkPassphrase(): string {
  return process.env.STELLAR_NETWORK === 'mainnet' ? Networks.PUBLIC : Networks.TESTNET;
}

function allowedOrigins(): string[] {
  return (process.env.STELLAR_SPONSOR_ALLOWED_ORIGINS ?? '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);
}

/** CORS headers only for explicitly allowed origins; same-origin needs none. */
export function corsHeaders(req: NextRequest): Record<string, string> {
  const origin = req.headers.get('origin');
  if (!origin || !allowedOrigins().includes(origin)) return {};
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    Vary: 'Origin',
  };
}

export function isOriginAllowed(req: NextRequest): boolean {
  const origin = req.headers.get('origin');
  if (!origin) return true; // server-to-server; protect with STELLAR_SPONSOR_API_KEY
  return origin === req.nextUrl.origin || allowedOrigins().includes(origin);
}

export function isAuthorized(req: NextRequest): boolean {
  const key = process.env.STELLAR_SPONSOR_API_KEY;
  if (!key) return true;
  return req.headers.get('authorization') === `Bearer ${key}`;
}

// Best-effort, per-instance limiter. On serverless platforms each instance keeps
// its own counters; use a shared store (e.g. Redis) for a hard guarantee.
const hits = new Map<string, number[]>();
export function rateLimited(key: string, limit = Number(process.env.STELLAR_SPONSOR_RATE_LIMIT) || DEFAULT_RATE_LIMIT): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 10_000) {
    for (const [k, times] of hits) if (times.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(k);
  }
  return recent.length > limit;
}

export function clientIp(req: NextRequest): string {
  return req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || req.headers.get('x-real-ip') || 'unknown';
}

export function json(req: NextRequest, body: unknown, status: number) {
  return NextResponse.json(body, { status, headers: corsHeaders(req) });
}

/** Origin, API key and per-IP rate-limit checks. Returns a response to send, or null to continue. */
export function guard(req: NextRequest, scope: string): NextResponse | null {
  if (!isOriginAllowed(req)) return json(req, { error: 'Origin not allowed' }, 403);
  if (!isAuthorized(req)) return json(req, { error: 'Unauthorized' }, 401);
  if (rateLimited(`${scope}:ip:${clientIp(req)}`)) return json(req, { error: 'Too many requests' }, 429);
  return null;
}

function loadKeypair(...envNames: string[]): Keypair | null {
  for (const name of envNames) {
    const secret = process.env[name];
    if (!secret) continue;
    try {
      return Keypair.fromSecret(secret);
    } catch {
      return null;
    }
  }
  return null;
}

/** Account that pays fee bumps. */
export function loadSponsor(): Keypair | null {
  return loadKeypair('STELLAR_SPONSOR_SECRET_KEY', 'SPONSOR_SECRET_KEY');
}

/** Account that deploys passkey smart accounts (defaults to the sponsor). */
export function loadDeployer(): Keypair | null {
  return loadKeypair('STELLAR_DEPLOYER_SECRET_KEY', 'STELLAR_SPONSOR_SECRET_KEY', 'SPONSOR_SECRET_KEY');
}
