import { NextRequest, NextResponse } from 'next/server';
import { FeeBumpTransaction, Networks, Transaction, TransactionBuilder } from '@stellar/stellar-sdk';
import { createFeeBumpTransaction } from '@blue-stellar/core';
import { corsHeaders, guard, json, loadSponsor, networkPassphrase, rateLimited } from '../../../lib/relayer';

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
  const blocked = guard(req, 'sponsor');
  if (blocked) return blocked;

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
