import { NextRequest, NextResponse } from 'next/server';
import { TransactionBuilder, rpc, xdr, Address } from '@stellar/stellar-sdk';
import { buildDeploySmartAccountOperation, deriveSmartAccountAddress } from '@blue-stellar/passkey';
import { PASSKEY_DEPLOYER, PASSKEY_WASM_HASH, TESTNET_RPC_URL } from '../../../lib/passkey-config';
import { clientIp, corsHeaders, guard, json, loadDeployer, networkPassphrase, rateLimited } from '../../../lib/relayer';

/**
 * Deploys a passkey smart account for PasskeyConnector's `deploy` callback.
 *
 * The browser sends the passkey's public key and salt. The operation is rebuilt
 * here from those values with this server's deployer and WASM hash, so the
 * route can only ever deploy blue smart accounts, never arbitrary contracts.
 *
 *   STELLAR_DEPLOYER_SECRET_KEY  deployer account (falls back to STELLAR_SPONSOR_SECRET_KEY)
 *   STELLAR_RPC_URL              Soroban RPC (default: public testnet RPC)
 */

const HEX_65 = /^04[0-9a-fA-F]{128}$/;
const HEX_32 = /^[0-9a-fA-F]{64}$/;
const CONFIRM_TIMEOUT_MS = 30_000;

function rpcServer() {
  return new rpc.Server(process.env.STELLAR_RPC_URL || TESTNET_RPC_URL);
}

async function contractExists(server: rpc.Server, contractId: string): Promise<boolean> {
  const key = xdr.LedgerKey.contractData(
    new xdr.LedgerKeyContractData({
      contract: Address.fromString(contractId).toScAddress(),
      key: xdr.ScVal.scvLedgerKeyContractInstance(),
      durability: xdr.ContractDataDurability.persistent,
    })
  );
  const { entries } = await server.getLedgerEntries(key);
  return entries.length > 0;
}

export async function OPTIONS(req: NextRequest) {
  return new NextResponse(null, { status: 204, headers: corsHeaders(req) });
}

/** GET /api/deploy-account: health check. */
export async function GET(req: NextRequest) {
  const deployer = loadDeployer();
  const matches = deployer?.publicKey() === PASSKEY_DEPLOYER;
  return json(
    req,
    {
      ready: !!deployer && matches,
      deployerAddress: PASSKEY_DEPLOYER,
      wasmHash: PASSKEY_WASM_HASH,
      message: !deployer
        ? 'Set STELLAR_DEPLOYER_SECRET_KEY (or STELLAR_SPONSOR_SECRET_KEY) to enable passkey accounts.'
        : !matches
          ? `The configured secret key is for ${deployer.publicKey()}, but the site expects ${PASSKEY_DEPLOYER}. Set NEXT_PUBLIC_PASSKEY_DEPLOYER to match.`
          : 'Passkey account deployment is ready.',
    },
    200
  );
}

/**
 * POST /api/deploy-account
 * Body: SmartAccountDeployRequest from @blue-stellar/passkey
 *       ({ contractId, publicKeyHex, saltHex, deployerAddress, networkPassphrase, ... })
 * Returns: { contractId, hash? , alreadyDeployed? }
 */
export async function POST(req: NextRequest) {
  const blocked = guard(req, 'deploy');
  if (blocked) return blocked;

  const deployer = loadDeployer();
  if (!deployer) {
    return json(req, { error: 'Passkey accounts aren’t configured on this server (missing deployer key).' }, 503);
  }
  if (deployer.publicKey() !== PASSKEY_DEPLOYER) {
    return json(req, { error: 'Server deployer key does not match NEXT_PUBLIC_PASSKEY_DEPLOYER.' }, 503);
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json(req, { error: 'Invalid JSON request body' }, 400);
  }

  const { contractId, publicKeyHex, saltHex } = body;
  const passphrase = networkPassphrase();
  if (typeof publicKeyHex !== 'string' || !HEX_65.test(publicKeyHex)) {
    return json(req, { error: 'publicKeyHex must be a 65-byte uncompressed secp256r1 key in hex.' }, 400);
  }
  if (typeof saltHex !== 'string' || !HEX_32.test(saltHex)) {
    return json(req, { error: 'saltHex must be 32 bytes in hex.' }, 400);
  }
  if (body.deployerAddress !== PASSKEY_DEPLOYER || body.networkPassphrase !== passphrase) {
    return json(req, { error: 'Request was built for a different deployer or network.' }, 400);
  }

  const salt = Buffer.from(saltHex, 'hex');
  const expected = deriveSmartAccountAddress({ deployerAddress: PASSKEY_DEPLOYER, salt, networkPassphrase: passphrase });
  if (contractId !== expected) {
    return json(req, { error: 'contractId does not match the deployer and salt.' }, 400);
  }
  // A second, tighter limit on account creation itself.
  if (rateLimited(`deploy:create:${clientIp(req)}`, 5)) {
    return json(req, { error: 'Too many accounts created recently. Try again in a minute.' }, 429);
  }

  const server = rpcServer();
  try {
    if (await contractExists(server, expected)) {
      return json(req, { contractId: expected, alreadyDeployed: true }, 200);
    }

    const operation = buildDeploySmartAccountOperation({
      deployerAddress: PASSKEY_DEPLOYER,
      wasmHash: PASSKEY_WASM_HASH,
      salt,
      publicKeyBytes: Buffer.from(publicKeyHex, 'hex'),
    });

    const source = await server.getAccount(PASSKEY_DEPLOYER);
    const tx = await server.prepareTransaction(
      new TransactionBuilder(source, { fee: '1000', networkPassphrase: passphrase })
        .addOperation(operation)
        .setTimeout(60)
        .build()
    );
    tx.sign(deployer);

    const sent = await server.sendTransaction(tx);
    if (sent.status === 'ERROR' || sent.status === 'TRY_AGAIN_LATER') {
      return json(req, { error: `Network rejected the deployment (${sent.status}). Try again.` }, 502);
    }

    const deadline = Date.now() + CONFIRM_TIMEOUT_MS;
    while (Date.now() < deadline) {
      const result = await server.getTransaction(sent.hash);
      if (result.status === 'SUCCESS') return json(req, { contractId: expected, hash: sent.hash }, 200);
      if (result.status === 'FAILED') return json(req, { error: 'Deployment transaction failed.', hash: sent.hash }, 502);
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
    return json(req, { error: 'Deployment is taking longer than expected.', hash: sent.hash }, 504);
  } catch (err: any) {
    return json(req, { error: `Deployment failed: ${err?.message || 'unknown error'}` }, 502);
  }
}
