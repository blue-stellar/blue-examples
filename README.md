# blue-examples

Interactive Next.js App Router showcase application demonstrating the complete Project Blue developer experience on Stellar & Soroban.

## Featured Primitives

1. **Biometric WebAuthn Passkeys (`@blue-stellar/passkey`)**: Seed-phrase-free onboarding using FaceID / TouchID backed by Soroban secp256r1 smart contracts.
2. **Zero-Gas Fee Sponsorship (`@blue-stellar/core`)**: Seamless Fee-Bump envelope wrapping where dApps pay the network fee for end users.
3. **Automated Pre-Flight Trustline Resolution (`@blue-stellar/core`)**: Proactive deficit reserve checks that prepend `changeTrust` operations automatically.
4. **Reactive Ledger State (`@blue-stellar/react`)**: Real-time balance polling and automatic query cache invalidation on transaction settlement.
5. **Drop-in UI Components (`@blue-stellar/ui`)**: Accessible two-tier connect modal and transaction simulation preview modal.

## Getting Started

### Local Development

This example references sibling packages via `file:../<package>`. Ensure sibling repositories (`blue-core`, `blue-passkey`, `blue-react`, `blue-ui`) are built first:

```bash
# Build sibling packages
cd ../blue-core && pnpm build
cd ../blue-passkey && pnpm build
cd ../blue-react && pnpm build
cd ../blue-ui && pnpm build

# Run the showcase app
cd ../blue-examples
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
