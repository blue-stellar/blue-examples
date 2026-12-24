# Architecture — `blue-examples`

`blue-examples` is the live showcase, documentation portal, Button Studio, and reference Next.js App Router relayer implementation for Project Blue on Stellar and Soroban.

---

## 1. Routes

| Route | Purpose |
| --- | --- |
| `/` | Landing showcase: live `useSendTransaction` pipeline visual, live wallet/passkey connection & `AccountOverview` (XLM/USDC balances + Stellar Expert links), `SnowMotion` ecosystem showcase, Stellar protocol alignment & Testnet WASM verification, and Button Studio preview. |
| `/docs` | Complete developer documentation covering Quick Start, Packages, Stellar Protocol Alignment, Passkey Accounts, Fee Sponsorship, Trustlines, React Hooks, UI & Theming, Networks, and Ecosystem & Open Source (`SnowMotion`). |
| `/playground` | Interactive Button Studio with live presets (including SnowMotion's production theme), real modal preview, and React / Tailwind / CSS-variable code export. |
| `GET / POST /api/deploy-account` | Hardened Soroban smart-account deployment endpoint for `PasskeyConnector`. |
| `GET / POST /api/sponsor` | Hardened CAP-0015 fee-bump sponsorship endpoint for `BlueClient`. |

---

## 2. Hardened Stellar Relayer Design (`src/lib/relayer.ts`)

Both API routes enforce strict defenses so public deployments cannot be abused as open relays:

- **`/api/deploy-account`**:
  - Validates `publicKeyHex` (65-byte uncompressed `0x04...` secp256r1 key) and `saltHex` (32 bytes).
  - Re-derives `expectedContractId` server-side using `deriveSmartAccountAddress` and rejects mismatches.
  - Reconstructs `Operation.createCustomContract` server-side against the pinned `PASSKEY_WASM_HASH` so callers can never deploy arbitrary Soroban contracts.
  - Checks `getLedgerEntries` first (returning `alreadyDeployed: true` idempotently) and applies strict per-IP creation rate limiting (`5/min`).
- **`/api/sponsor`**:
  - Rejects unsigned inner transactions, nested fee-bump envelopes, or transactions where the sponsor account is the inner source.
  - Enforces server-controlled `STELLAR_SPONSOR_MAX_FEE` and `STELLAR_SPONSOR_MAX_TOTAL_FEE` (default `10_000_000` stroops = 1 XLM) covering Soroban resource fees.
  - Supports same-origin default CORS (`STELLAR_SPONSOR_ALLOWED_ORIGINS`), optional bearer API key (`STELLAR_SPONSOR_API_KEY`), and per-IP + per-source-account rate limits.
