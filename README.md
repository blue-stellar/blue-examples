# blue-examples

> **Live Demo**: [https://blue.izuaba.xyz/](https://blue.izuaba.xyz/)

Interactive Next.js App Router showcase application demonstrating the complete Project Blue developer experience on Stellar & Soroban.

## Featured Primitives

1. **Biometric WebAuthn Passkeys (`@blue-stellar/passkey`)**: Seed-phrase-free onboarding using FaceID / TouchID backed by Soroban secp256r1 smart contracts.
2. **Zero-Gas Fee Sponsorship (`@blue-stellar/core`)**: Seamless Fee-Bump envelope wrapping where dApps pay the network fee for end users.
3. **Automated Pre-Flight Trustline Resolution (`@blue-stellar/core`)**: Proactive deficit reserve checks that prepend `changeTrust` operations automatically.
4. **Reactive Ledger State (`@blue-stellar/react`)**: Real-time balance polling and automatic query cache invalidation on transaction settlement.
5. **Drop-in UI Components (`@blue-stellar/ui`)**: Accessible two-tier connect modal and transaction simulation preview modal.

The interactive connect playground on the home page previews button labels, modal titles, accent colors, and corner radius. The same options are available through `BlueConnectButton`:

```tsx
<BlueConnectButton
  label="Connect wallet"
  modalTitle="Choose a wallet"
  theme={{
    accentColor: '#2457ff',
    accentColorForeground: '#ffffff',
    backgroundColor: '#ffffff',
    color: '#171717',
    borderColor: '#171717',
    borderRadius: 2,
  }}
/>
```

`StellarWalletsKitAdapter` loads Stellar Wallets Kit's default wallet modules when no custom module list is supplied. Pass `modules` to configure a specific wallet set.

## Deploying to Vercel

`blue-examples` is configured for **zero-config deployment on Vercel**.

1. Go to your [Vercel Dashboard](https://vercel.com/new).
2. Click **Import Repository** and select `blue-stellar/blue-examples`.
3. Keep default settings (Vercel automatically detects [`vercel.json`](./vercel.json), resolves sibling dependencies, builds packages, and deploys the Next.js frontend).
4. Click **Deploy**.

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
