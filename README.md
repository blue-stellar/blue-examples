# blue-examples

[![CI](https://github.com/blue-stellar/blue-examples/actions/workflows/ci.yml/badge.svg?branch=dev)](https://github.com/blue-stellar/blue-examples/actions/workflows/ci.yml)
[![Live Demo](https://img.shields.io/badge/Live-blue.izuaba.xyz-0052FF?style=flat-square)](https://blue.izuaba.xyz/)
[![Stellar & Soroban](https://img.shields.io/badge/Stellar-Testnet%20%7C%20Mainnet-0052FF?style=flat-square)](https://stellar.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)
[![Open Issues](https://img.shields.io/github/issues/blue-stellar/blue-examples?style=flat-square)](https://github.com/blue-stellar/blue-examples/issues)

Interactive Next.js App Router showcase, documentation site, Button Studio, and reference gasless Stellar relayer routes for the **Project Blue** Stellar & Soroban SDK.

This source repository is MIT licensed. The `private` flag in `package.json` only prevents accidental publication of the showcase app to npm.

| Resource | Link |
| --- | --- |
| Live App & Docs | [https://blue.izuaba.xyz/](https://blue.izuaba.xyz/) |
| Interactive Button Studio | [https://blue.izuaba.xyz/playground](https://blue.izuaba.xyz/playground) |
| Verified Testnet WASM Hash | `dbd369b5e51d478b92952dc7e47a4735bf458de1746dc2bed3cbd1f89c4eba84` |
| Testnet Deployer | [`GCDNUV...47E3HHUF`](https://stellar.expert/explorer/testnet/account/GCDNUVFGNUQWYK6GWZ5NG66YMLBT3DHMJIYZJMDWQREXFOF547E3HHUF) |
| Production Ecosystem App | [QreeGames/snowmotion](https://github.com/QreeGames/snowmotion) ([Play Live](https://snowmotion.vercel.app)) |
| Architecture & Relayer Guide | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) |
| Changelog | [CHANGELOG.md](CHANGELOG.md) |
| Contributing & Security | [CONTRIBUTING.md](CONTRIBUTING.md) · [SECURITY.md](SECURITY.md) |

---

## Featured Stellar & Soroban Primitives

1. **Biometric WebAuthn Passkeys (`@blue-stellar/passkey`)**: Seed-phrase-free onboarding using Face ID / Touch ID backed by Soroban **CAP-0051** `secp256r1` smart accounts deployed via `POST /api/deploy-account`.
2. **Zero-Gas Fee Sponsorship (`@blue-stellar/core`)**: Protocol-native **CAP-0015** `FeeBumpTransaction` sponsorship via hardened `POST /api/sponsor` with fee caps, origin validation, and rate limiting.
3. **Automated Trustline Pre-Flight (`@blue-stellar/core`)**: Proactive `0.5 XLM` base-reserve checks and automatic `changeTrust` prepending for classic assets.
4. **Reactive Ledger State (`@blue-stellar/react`)**: Real-time XLM & USDC balance polling across classic `G...` and Soroban `C...` accounts with automatic cache invalidation.
5. **Drop-in, Themeable UI (`@blue-stellar/ui`)**: Accessible passkey-first connect modal, account modal with Stellar Expert links, and live Button Studio (including the live **SnowMotion** production theme preset).

---

## Architecture Overview

```mermaid
flowchart LR
    Browser["Next.js App (/, /docs, /playground)"] -->|"Passkey / Wallets Kit"| SDK["@blue-stellar/ui + react + core + passkey"]
    Browser -->|"POST /api/deploy-account"| Deploy["Hardened Passkey Deployer"]
    Browser -->|"POST /api/sponsor"| Sponsor["Hardened CAP-0015 Fee-Bump Relayer"]
    Deploy -->|"createCustomContract (pinned WASM)"| Soroban["Stellar Soroban RPC"]
    Sponsor -->|"FeeBumpTransaction (capped fee)"| Soroban
```

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for security controls and relayer environment variables.

---

## Ecosystem Adoption

- **[SnowMotion](https://github.com/QreeGames/snowmotion)** ([https://snowmotion.vercel.app](https://snowmotion.vercel.app)) — An open-source, 60 FPS Web3 arcade game built on Stellar & Soroban using all four `@blue-stellar/*` packages (`core`, `passkey`, `react`, `ui`) and the shared verified Testnet smart-account WASM. Featured directly on [`https://blue.izuaba.xyz/`](https://blue.izuaba.xyz/), [`/docs#ecosystem`](https://blue.izuaba.xyz/docs#ecosystem), and [`/playground`](https://blue.izuaba.xyz/playground).

---

## Getting Started

### Local Development

This showcase references sibling packages via `file:../<package>` so you can develop against unreleased SDK changes locally. Clone and build the sibling packages first:

```bash
# Build sibling packages
cd ../blue-core && pnpm install && pnpm build
cd ../blue-passkey && pnpm install && pnpm build
cd ../blue-react && pnpm install && pnpm build
cd ../blue-ui && pnpm install && pnpm build

# Run the showcase app
cd ../blue-examples
cp .env.example .env.local
pnpm install
pnpm typecheck
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Deploying to Vercel

`blue-examples` is configured for zero-config deployment on Vercel via [`vercel.json`](vercel.json) and [`scripts/vercel-install.mjs`](scripts/vercel-install.mjs). Configure your relayer environment variables from [`.env.example`](.env.example) (`STELLAR_NETWORK`, `STELLAR_SPONSOR_SECRET_KEY`, `STELLAR_DEPLOYER_SECRET_KEY`, `NEXT_PUBLIC_PASSKEY_WASM_HASH`, `NEXT_PUBLIC_PASSKEY_DEPLOYER`).

---

## Contributing & Support

All pull requests target the **`dev`** branch. Browse open issues in [GitHub Issues](https://github.com/blue-stellar/blue-examples/issues), read [CONTRIBUTING.md](CONTRIBUTING.md) and [GITHUB_REPOSITORY_SETTINGS.md](GITHUB_REPOSITORY_SETTINGS.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md), and [SUPPORT.md](SUPPORT.md). Report vulnerabilities privately via [SECURITY.md](SECURITY.md).

## License

Open-source under the [MIT License](LICENSE).
