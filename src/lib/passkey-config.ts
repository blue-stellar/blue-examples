/**
 * Public passkey smart-account settings for the demo (testnet).
 *
 * WASM hash: blue-passkey's smart-account contract, uploaded with
 * `pnpm deploy:contract` in blue-passkey. Deployer: the account whose secret is
 * STELLAR_DEPLOYER_SECRET_KEY (or STELLAR_SPONSOR_SECRET_KEY) on the server.
 * Override both with env vars when pointing the demo at your own deployment.
 */
export const PASSKEY_WASM_HASH =
  process.env.NEXT_PUBLIC_PASSKEY_WASM_HASH || 'dbd369b5e51d478b92952dc7e47a4735bf458de1746dc2bed3cbd1f89c4eba84';

export const PASSKEY_DEPLOYER =
  process.env.NEXT_PUBLIC_PASSKEY_DEPLOYER || 'GCDNUVFGNUQWYK6GWZ5NG66YMLBT3DHMJIYZJMDWQREXFOF547E3HHUF';

export const TESTNET_RPC_URL = 'https://soroban-testnet.stellar.org';
