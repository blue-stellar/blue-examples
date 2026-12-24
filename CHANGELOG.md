# Changelog

All notable changes to `blue-examples` are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- **Ecosystem Showcase** on `/` and `/docs#ecosystem` highlighting [SnowMotion](https://github.com/QreeGames/snowmotion) (`https://snowmotion.vercel.app`) as a live Stellar & Soroban app powered by `@blue-stellar/*`.
- **Stellar Protocol Alignment & On-Chain Verification** section on `/` and `/docs#stellar-architecture` surfacing CAP-0051, CAP-0015, SEP-41, and the verified Stellar Testnet Passkey WASM hash & Stellar Expert links.
- **SnowMotion** production theme preset in the interactive Button Studio (`/playground`).
- Direct **Stellar Expert** explorer links in `AccountOverview` for connected `G...` and `C...` accounts.
- `docs/ARCHITECTURE.md` and `CHANGELOG.md`.

## [0.2.0] - 2026-12-11

### Added
- Live Soroban passkey smart-account deployment route (`POST /api/deploy-account`) with server-side operation reconstruction and rate limiting.
- Hardened `/api/sponsor` CAP-0015 fee-bump relayer with fee caps, origin enforcement, and per-account rate limits.
- Self-hosted variable fonts (Bricolage Grotesque, Instrument Sans, JetBrains Mono) and Blueprint Paper UI redesign.
- Open-source governance files (`LICENSE`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `SUPPORT.md`).

## [0.1.0] - 2026-11-30

### Added
- Initial Next.js App Router showcase with `/`, `/docs`, `/playground`, and `/api/sponsor`.
