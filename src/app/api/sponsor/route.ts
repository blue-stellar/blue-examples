import { NextRequest, NextResponse } from 'next/server';
import { Keypair, Networks, TransactionBuilder, Horizon } from '@stellar/stellar-sdk';
import { createFeeBumpTransaction } from '@blue-stellar/core';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders,
  });
}

/**
 * GET /api/sponsor
 * Health check & status endpoint for fee-bump relayer service.
 */
export async function GET() {
  const secret = process.env.STELLAR_SPONSOR_SECRET_KEY || process.env.SPONSOR_SECRET_KEY;
  const networkPassphrase =
    process.env.STELLAR_NETWORK_PASSPHRASE ||
    (process.env.STELLAR_NETWORK === 'mainnet' ? Networks.PUBLIC : Networks.TESTNET);

  let sponsorAccount: string | null = null;
  let isReady = false;

  if (secret) {
    try {
      const keypair = Keypair.fromSecret(secret);
      sponsorAccount = keypair.publicKey();
      isReady = true;
    } catch {
      isReady = false;
    }
  }

  return NextResponse.json(
    {
      ready: isReady,
      sponsorAccount,
      network: networkPassphrase === Networks.PUBLIC ? 'mainnet' : 'testnet',
      networkPassphrase,
      defaultMaxFee: process.env.STELLAR_SPONSOR_MAX_FEE || '500',
      message: isReady
        ? 'Fee bump sponsorship relayer is active and ready to sign transactions.'
        : 'Sponsorship relayer requires STELLAR_SPONSOR_SECRET_KEY environment variable.',
    },
    {
      status: 200,
      headers: corsHeaders,
    }
  );
}

/**
 * POST /api/sponsor
 * Wraps an inner transaction XDR in an outer FeeBumpTransaction envelope,
 * signs it using the sponsor secret key, and optionally submits it.
 *
 * Payload:
 * {
 *   "innerTxXdr": "AAAA...",     // or "transactionXdr"
 *   "maxFee": "500",             // optional stroops (defaults to env or 500)
 *   "networkPassphrase": "...",  // optional (defaults to Testnet or env)
 *   "submit": false              // optional (if true, submits to Horizon/RPC directly)
 * }
 */
export async function POST(req: NextRequest) {
  const secret = process.env.STELLAR_SPONSOR_SECRET_KEY || process.env.SPONSOR_SECRET_KEY;

  if (!secret) {
    return NextResponse.json(
      {
        error: 'Sponsor secret key not configured',
        message:
          'Set STELLAR_SPONSOR_SECRET_KEY in your environment variables or Vercel dashboard to enable zero-gas sponsorships.',
      },
      {
        status: 503,
        headers: corsHeaders,
      }
    );
  }

  let sponsorKeypair: Keypair;
  try {
    sponsorKeypair = Keypair.fromSecret(secret);
  } catch (err: any) {
    return NextResponse.json(
      {
        error: 'Invalid sponsor secret key format',
        message: err?.message || 'Could not parse keypair from secret',
      },
      {
        status: 500,
        headers: corsHeaders,
      }
    );
  }

  let body: {
    innerTxXdr?: string;
    transactionXdr?: string;
    maxFee?: string;
    networkPassphrase?: string;
    submit?: boolean;
    horizonUrl?: string;
  };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON request body' },
      { status: 400, headers: corsHeaders }
    );
  }

  const rawXdr = body.innerTxXdr || body.transactionXdr;
  if (!rawXdr || typeof rawXdr !== 'string') {
    return NextResponse.json(
      {
        error: 'Missing transaction XDR',
        message: 'Provide "innerTxXdr" or "transactionXdr" string in JSON body.',
      },
      { status: 400, headers: corsHeaders }
    );
  }

  const networkPassphrase =
    body.networkPassphrase ||
    process.env.STELLAR_NETWORK_PASSPHRASE ||
    (process.env.STELLAR_NETWORK === 'mainnet' ? Networks.PUBLIC : Networks.TESTNET);

  const fee = body.maxFee || process.env.STELLAR_SPONSOR_MAX_FEE || '500';

  let feeBumpTx;
  try {
    feeBumpTx = createFeeBumpTransaction({
      innerTx: rawXdr,
      sponsorKeypair,
      fee,
      networkPassphrase,
    });
  } catch (err: any) {
    return NextResponse.json(
      {
        error: 'Failed to construct fee bump transaction',
        details: err?.message || String(err),
      },
      { status: 400, headers: corsHeaders }
    );
  }

  const feeBumpTxXdr = feeBumpTx.toXDR();

  // If client requested direct submission to network
  if (body.submit) {
    const horizonUrl =
      body.horizonUrl ||
      process.env.STELLAR_HORIZON_URL ||
      (networkPassphrase === Networks.PUBLIC
        ? 'https://horizon.stellar.org'
        : 'https://horizon-testnet.stellar.org');

    try {
      const server = new Horizon.Server(horizonUrl);
      const submitResult = await server.submitTransaction(feeBumpTx);
      return NextResponse.json(
        {
          success: true,
          submitted: true,
          hash: submitResult.hash,
          ledger: submitResult.ledger,
          feeBumpTxXdr,
          sponsorAccount: sponsorKeypair.publicKey(),
        },
        { status: 200, headers: corsHeaders }
      );
    } catch (submitErr: any) {
      const resultCodes =
        submitErr?.response?.data?.extras?.result_codes || submitErr?.message;
      return NextResponse.json(
        {
          error: 'Transaction submission rejected by Stellar network',
          details: resultCodes,
          feeBumpTxXdr,
        },
        { status: 400, headers: corsHeaders }
      );
    }
  }

  // Standard return envelope for SDK middleware consumption
  return NextResponse.json(
    {
      success: true,
      feeBumpTxXdr,
      xdr: feeBumpTxXdr,
      sponsorAccount: sponsorKeypair.publicKey(),
      maxFee: fee,
    },
    {
      status: 200,
      headers: corsHeaders,
    }
  );
}
