'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Header } from '../../components/Header';
import { BlueLogo } from '../../components/BlueLogo';
import {
  KeyIcon,
  ZapIcon,
  RefreshCwIcon,
  RadioIcon,
  PaletteIcon,
  LayersIcon,
  CopyIcon,
  CheckIcon,
} from '../../components/Icons';

export default function DocsPage() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyCode = (code: string, index: number) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const SECTIONS = [
    { id: 'quickstart', title: 'Quick Start' },
    { id: 'packages', title: 'Packages Overview' },
    { id: 'passkeys', title: 'WebAuthn Passkeys' },
    { id: 'gasless', title: 'Zero-Gas Fee Sponsorship' },
    { id: 'trustlines', title: 'Automated Trustlines' },
    { id: 'react-hooks', title: 'React Hooks API' },
    { id: 'ui-components', title: 'UI Components & Theming' },
    { id: 'networks', title: 'Network Configuration' },
  ];

  const CODE_SNIPPETS = {
    install: `pnpm add @blue-stellar/core @blue-stellar/react @blue-stellar/ui @blue-stellar/passkey @stellar/stellar-sdk @tanstack/react-query`,
    providerSetup: `import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BlueClient, StellarWalletsKitAdapter } from '@blue-stellar/core';
import { PasskeyConnector } from '@blue-stellar/passkey';
import { BlueProvider } from '@blue-stellar/react';
import { Networks } from '@stellar/stellar-sdk';
import '@blue-stellar/ui/styles.css';

const queryClient = new QueryClient();

const client = new BlueClient({
  rpcUrl: 'https://mainnet.stellar.org',
  networkPassphrase: Networks.PUBLIC,
  connectors: [
    new PasskeyConnector({
      id: 'passkey',
      name: 'Passkey Smart Account',
      rpName: 'my-dapp',
      networkPassphrase: Networks.PUBLIC,
    }),
    new StellarWalletsKitAdapter({
      id: 'stellar-wallets',
      name: 'Freighter / Browser Wallets',
    }),
  ],
});

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <BlueProvider client={client} autoConnect={true}>
        {children}
      </BlueProvider>
    </QueryClientProvider>
  );
}`,
    passkeyUsage: `import { PasskeyConnector } from '@blue-stellar/passkey';
import { Networks } from '@stellar/stellar-sdk';

const passkey = new PasskeyConnector({
  rpId: window.location.hostname,
  rpName: 'My Stellar dApp',
  networkPassphrase: Networks.PUBLIC,
});

// Register biometric authenticator and generate secp256r1 keypair
const account = await passkey.connect();
console.log('Connected smart account:', account.address);`,
    feeBumpUsage: `import { useSendTransaction } from '@blue-stellar/react';

// In your React Component:
const { sendTransactionAsync, isPending } = useSendTransaction();

const handleSubmit = async () => {
  const result = await sendTransactionAsync({
    xdr: userTxXdr,
    // When sponsor is true, Blue routes the transaction to your configured
    // sponsorship relayer or signing delegate to wrap in a FeeBump envelope
    sponsor: true,
  });

  console.log('User paid $0.00 gas! Tx Hash:', result.hash);
};`,
    feeBumpRelayer: `import { createFeeBumpTransaction } from '@blue-stellar/core';
import { Keypair } from '@stellar/stellar-sdk';

// Backend Relayer Endpoint (e.g. Next.js API route or AWS Lambda)
export async function POST(req: Request) {
  const { innerTxXdr } = await req.json();
  const relayerKeypair = Keypair.fromSecret(process.env.RELAYER_SECRET_KEY!);

  // Wrap user's signed inner transaction with relayer as feeSource
  const feeBumpTx = createFeeBumpTransaction({
    innerTx: innerTxXdr,
    feeSource: relayerKeypair.publicKey(),
    baseFee: '100', // 100 stroops (0.00001 XLM)
    signer: (tx) => tx.sign(relayerKeypair),
  });

  return Response.json({ feeBumpXdr: feeBumpTx.toXDR() });
}`,
    trustlineAuto: `import { useSendTransaction } from '@blue-stellar/react';

const { sendTransactionAsync } = useSendTransaction();

// Automatically detects missing trustlines and prepends changeTrust operation
const result = await sendTransactionAsync({
  xdr: paymentXdr,
  autoPrependTrustline: {
    assetCode: 'USDC',
    assetIssuer: 'GA5ZSEJYB37JRC5AVCIA5MOP4RHTM335X2KGX3IHOJAPP5RE34K4KZVN',
  },
  // Seamlessly combine with zero-gas sponsorship!
  sponsor: true,
});`,
    trustlineCore: `import { checkTrustlineStatus, ensureTrustline } from '@blue-stellar/core';

// 1. Inspect trustline existence and reserve requirements
const status = await checkTrustlineStatus({
  client,
  accountAddress: userAddress,
  assetCode: 'USDC',
  assetIssuer: 'GA5ZSEJYB37JRC5AVCIA5MOP4RHTM335X2KGX3IHOJAPP5RE34K4KZVN',
});

if (!status.hasTrustline) {
  console.log('Trustline missing! Required base reserve: 0.5 XLM');

  // 2. Automatically prepend changeTrust operation into the transaction envelope
  const preparedXdr = await ensureTrustline({
    client,
    transactionXdr: originalXdr,
    assetCode: 'USDC',
    assetIssuer: 'GA5ZSEJYB37JRC5AVCIA5MOP4RHTM335X2KGX3IHOJAPP5RE34K4KZVN',
  });
}`,
    reactHooks: `import { useAccount, useBalance, useSendTransaction } from '@blue-stellar/react';

export function WalletWidget() {
  const { address, isConnected } = useAccount();
  const { data: balance, isLoading } = useBalance({ assetCode: 'XLM', watch: true });
  const { sendTransactionAsync, isPending } = useSendTransaction();

  const handlePay = async () => {
    const res = await sendTransactionAsync({
      xdr: myTxXdr,
      autoPrependTrustline: {
        assetCode: 'USDC',
        assetIssuer: 'GA5ZSEJYB37JRC5AVCIA5MOP4RHTM335X2KGX3IHOJAPP5RE34K4KZVN',
      },
      sponsor: true, // dApp pays gas via fee-bump
    });
    console.log('Confirmed in ledger:', res.ledger);
  };

  return (
    <div>
      <p>Address: {address}</p>
      <p>Balance: {isLoading ? 'Loading...' : balance?.formatted}</p>
      <button onClick={handlePay} disabled={isPending}>Send USDC</button>
    </div>
  );
}`,
    buttonTheming: `import { BlueConnectButton } from '@blue-stellar/ui';

<BlueConnectButton
  label="CONNECT WALLET"
  theme={{
    accentColor: '#0052FF',
    accentColorForeground: '#FFFFFF',
    borderColor: '#000000',
    borderWidth: '3px',
    borderRadius: '12px',
    boxShadow: '4px 4px 0px #000000',
    fontWeight: 800,
    textTransform: 'uppercase',
  }}
/>`,
  };

  return (
    <div className="neo-page min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Breadcrumb & Header */}
        <div className="max-w-4xl mb-10">
          <div className="flex items-center gap-2 mb-3">
            <Link
              href="/"
              className="text-xs font-mono font-bold text-slate-400 hover:text-white transition uppercase"
            >
              ← Home
            </Link>
            <span className="text-slate-600 font-mono text-xs">/</span>
            <span className="text-xs font-mono font-bold text-[#0052FF] uppercase">Documentation</span>
          </div>

          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-black text-white border-2 border-black font-mono text-xs font-bold uppercase shadow-[3px_3px_0px_#0052FF] mb-4">
            <BlueLogo size={12} shadowOffset={1.5} />
            <span>Developer Reference /// Stellar + Soroban</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-[-0.03em] text-white uppercase mb-3">
            blue documentation
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
            Build production-ready Stellar and Soroban dApps with seed-phrase-free passkeys,
            zero-gas fee sponsorships, automated trustline preflights, and reactive ledger state.
          </p>
        </div>

        {/* Content Layout: Sticky Sidebar Navigation + Documentation Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10 items-start">
          {/* Sidebar */}
          <aside className="sticky top-24 hidden lg:block rounded-xl border-2 border-black bg-slate-900/90 p-4 shadow-[4px_4px_0px_#000000]">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 block mb-3 px-2">
              On this page
            </span>
            <nav className="space-y-1 font-mono text-xs font-bold">
              {SECTIONS.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="block px-2.5 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition"
                >
                  {sec.title}
                </a>
              ))}
            </nav>
          </aside>

          {/* Main Documentation Articles */}
          <div className="space-y-12">
            {/* Quick Start Section */}
            <section id="quickstart" className="scroll-mt-24 rounded-2xl border-2 border-black bg-slate-900/90 p-6 sm:p-8 shadow-[6px_6px_0px_#000000]">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#0052FF] text-white font-mono text-[10px] font-bold uppercase">
                  Step 01
                </span>
                <h2 className="text-2xl font-black text-white uppercase tracking-tight">Quick Start</h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 mb-4 leading-relaxed">
                Install the blue SDK primitives along with Stellar SDK and TanStack React Query.
              </p>

              <div className="relative rounded-xl border-2 border-black bg-slate-950 overflow-hidden shadow-[3px_3px_0px_#000] mb-6">
                <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800 bg-black/40">
                  <span className="text-[11px] font-mono font-bold text-slate-400 uppercase">Terminal</span>
                  <button
                    onClick={() => copyCode(CODE_SNIPPETS.install, 1)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase px-2.5 py-1 bg-white text-black rounded hover:bg-slate-200 transition"
                  >
                    {copiedIndex === 1 ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
                    <span>{copiedIndex === 1 ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <pre className="p-4 text-xs font-mono text-[#00F0FF] overflow-x-auto selection:bg-[#0052FF] selection:text-white">
                  {CODE_SNIPPETS.install}
                </pre>
              </div>

              <h3 className="text-base font-bold text-white uppercase mb-2">Provider Configuration</h3>
              <p className="text-xs sm:text-sm text-slate-300 mb-4 leading-relaxed">
                Wrap your application root in <code className="text-[#00F0FF] font-mono">&lt;BlueProvider&gt;</code> configured with your desired RPC endpoint, network passphrase, and connector registry:
              </p>

              <div className="relative rounded-xl border-2 border-black bg-slate-950 overflow-hidden shadow-[3px_3px_0px_#000]">
                <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800 bg-black/40">
                  <span className="text-[11px] font-mono font-bold text-slate-400 uppercase">providers.tsx</span>
                  <button
                    onClick={() => copyCode(CODE_SNIPPETS.providerSetup, 2)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase px-2.5 py-1 bg-white text-black rounded hover:bg-slate-200 transition"
                  >
                    {copiedIndex === 2 ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
                    <span>{copiedIndex === 2 ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <pre className="p-4 text-xs font-mono text-slate-200 overflow-x-auto max-h-80 selection:bg-[#0052FF] selection:text-white">
                  {CODE_SNIPPETS.providerSetup}
                </pre>
              </div>
            </section>

            {/* Packages Architecture Overview */}
            <section id="packages" className="scroll-mt-24 rounded-2xl border-2 border-black bg-slate-900/90 p-6 sm:p-8 shadow-[6px_6px_0px_#000000]">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#0052FF] text-white font-mono text-[10px] font-bold uppercase">
                  Architecture
                </span>
                <h2 className="text-2xl font-black text-white uppercase tracking-tight">Packages Overview</h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 mb-6 leading-relaxed">
                Blue is organized into 5 standalone repositories under the <code className="text-white font-mono">blue-stellar</code> GitHub organization. Use only what you need.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-950/80 border-2 border-black shadow-[3px_3px_0px_#000]">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="p-1.5 bg-[#0052FF] text-white rounded-lg border border-black"><LayersIcon size={14} /></span>
                    <h3 className="font-mono font-bold text-sm text-white">@blue-stellar/core</h3>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Framework-agnostic engine. Handles Horizon/RPC clients, connector lifecycles, fee-bump transaction creation, trustline pre-flight calculation, and human-readable XDR simulation parsing.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/80 border-2 border-black shadow-[3px_3px_0px_#000]">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="p-1.5 bg-[#0052FF] text-white rounded-lg border border-black"><KeyIcon size={14} /></span>
                    <h3 className="font-mono font-bold text-sm text-white">@blue-stellar/passkey</h3>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    WebAuthn secp256r1 authenticator and Soroban custom smart account connector. Parses browser attestation public keys and normalizes DER signatures into raw (r, s) byte arrays.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/80 border-2 border-black shadow-[3px_3px_0px_#000]">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="p-1.5 bg-[#0052FF] text-white rounded-lg border border-black"><RadioIcon size={14} /></span>
                    <h3 className="font-mono font-bold text-sm text-white">@blue-stellar/react</h3>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    React context and reactive hooks powered by TanStack Query. Provides useAccount, useConnect, useDisconnect, useBalance with live ledger polling, and useSendTransaction.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/80 border-2 border-black shadow-[3px_3px_0px_#000]">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="p-1.5 bg-[#0052FF] text-white rounded-lg border border-black"><PaletteIcon size={14} /></span>
                    <h3 className="font-mono font-bold text-sm text-white">@blue-stellar/ui</h3>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Accessible, zero-config components including BlueConnectButton, BlueConnectModal (two-tier passkey + extension wallet), and BlueTxPreviewModal with custom theme styling.
                  </p>
                </div>
              </div>
            </section>

            {/* WebAuthn Passkeys Section */}
            <section id="passkeys" className="scroll-mt-24 rounded-2xl border-2 border-black bg-slate-900/90 p-6 sm:p-8 shadow-[6px_6px_0px_#000000]">
              <div className="flex items-center gap-2 mb-2">
                <span className="p-1 bg-[#0052FF] text-white rounded-md border border-black"><KeyIcon size={14} /></span>
                <h2 className="text-2xl font-black text-white uppercase tracking-tight">WebAuthn Passkeys</h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 mb-4 leading-relaxed">
                Biometric onboarding with zero seed phrases. Uses hardware-backed TouchID / FaceID keys verified natively inside Soroban smart contracts using <code className="text-[#00F0FF] font-mono">env.crypto().secp256r1_verify</code>.
              </p>

              <div className="relative rounded-xl border-2 border-black bg-slate-950 overflow-hidden shadow-[3px_3px_0px_#000]">
                <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800 bg-black/40">
                  <span className="text-[11px] font-mono font-bold text-slate-400 uppercase">passkey.ts</span>
                  <button
                    onClick={() => copyCode(CODE_SNIPPETS.passkeyUsage, 3)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase px-2.5 py-1 bg-white text-black rounded hover:bg-slate-200 transition"
                  >
                    {copiedIndex === 3 ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
                    <span>{copiedIndex === 3 ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <pre className="p-4 text-xs font-mono text-slate-200 overflow-x-auto selection:bg-[#0052FF] selection:text-white">
                  {CODE_SNIPPETS.passkeyUsage}
                </pre>
              </div>
            </section>

            {/* Zero-Gas Fee Sponsorship Section */}
            <section id="gasless" className="scroll-mt-24 rounded-2xl border-2 border-black bg-slate-900/90 p-6 sm:p-8 shadow-[6px_6px_0px_#000000]">
              <div className="flex items-center gap-2 mb-2">
                <span className="p-1 bg-[#0052FF] text-white rounded-md border border-black"><ZapIcon size={14} /></span>
                <h2 className="text-2xl font-black text-white uppercase tracking-tight">Zero-Gas Fee Sponsorship</h2>
              </div>
              <div className="space-y-3 text-xs sm:text-sm text-slate-300 mb-6 leading-relaxed">
                <p>
                  On Stellar, transactions require a base network fee paid in native XLM (minimum 100 stroops or 0.00001 XLM). For users onboarded through biometric passkeys or newly funded wallets, having 0 XLM is the #1 reason transactions fail.
                </p>
                <p>
                  Blue implements protocol-level sponsorship via Stellar&apos;s native <code className="text-[#00F0FF] font-mono">FeeBumpTransaction</code> envelope (CAP-0015). Unlike other blockchains that require complicated smart contract paymasters or bundlers, Stellar supports fee sponsorship at the core consensus level:
                </p>
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 font-mono text-xs text-slate-300">
                  <div className="text-[#00F0FF] font-bold uppercase tracking-wider text-[11px]">[ How Zero-Gas Sponsorship Works ]</div>
                  <div>1. User creates and signs their inner transaction with their Passkey or Wallet.</div>
                  <div>2. Frontend sends the inner transaction to your backend relayer or sponsor endpoint.</div>
                  <div>3. Relayer wraps the inner transaction in a FeeBump envelope and signs as <span className="text-white font-bold">feeSource</span>.</div>
                  <div>4. Relayer submits to Stellar RPC. The network charges the relayer the 0.00001 XLM fee.</div>
                  <div className="text-emerald-400 font-bold">✓ The end user pays exactly $0.00 in XLM gas fees.</div>
                </div>
              </div>

              {/* Code Samples for Gasless */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-xs font-mono font-bold text-slate-300 uppercase mb-2">Frontend Usage (React Hook)</h3>
                  <div className="relative rounded-xl border-2 border-black bg-slate-950 overflow-hidden shadow-[3px_3px_0px_#000]">
                    <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800 bg-black/40">
                      <span className="text-[11px] font-mono font-bold text-slate-400 uppercase">frontend.tsx</span>
                      <button
                        onClick={() => copyCode(CODE_SNIPPETS.feeBumpUsage, 4)}
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase px-2.5 py-1 bg-white text-black rounded hover:bg-slate-200 transition"
                      >
                        {copiedIndex === 4 ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
                        <span>{copiedIndex === 4 ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <pre className="p-4 text-xs font-mono text-slate-200 overflow-x-auto selection:bg-[#0052FF] selection:text-white">
                      {CODE_SNIPPETS.feeBumpUsage}
                    </pre>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-mono font-bold text-slate-300 uppercase mb-2">Backend Relayer (Next.js / Node API Route)</h3>
                  <div className="relative rounded-xl border-2 border-black bg-slate-950 overflow-hidden shadow-[3px_3px_0px_#000]">
                    <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800 bg-black/40">
                      <span className="text-[11px] font-mono font-bold text-slate-400 uppercase">api/sponsor/route.ts</span>
                      <button
                        onClick={() => copyCode(CODE_SNIPPETS.feeBumpRelayer, 7)}
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase px-2.5 py-1 bg-white text-black rounded hover:bg-slate-200 transition"
                      >
                        {copiedIndex === 7 ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
                        <span>{copiedIndex === 7 ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <pre className="p-4 text-xs font-mono text-slate-200 overflow-x-auto selection:bg-[#0052FF] selection:text-white">
                      {CODE_SNIPPETS.feeBumpRelayer}
                    </pre>
                  </div>
                </div>
              </div>
            </section>

            {/* Automated Trustlines Section */}
            <section id="trustlines" className="scroll-mt-24 rounded-2xl border-2 border-black bg-slate-900/90 p-6 sm:p-8 shadow-[6px_6px_0px_#000000]">
              <div className="flex items-center gap-2 mb-2">
                <span className="p-1 bg-[#0052FF] text-white rounded-md border border-black"><RefreshCwIcon size={14} /></span>
                <h2 className="text-2xl font-black text-white uppercase tracking-tight">Automated Pre-Flight Trustlines</h2>
              </div>
              <div className="space-y-3 text-xs sm:text-sm text-slate-300 mb-6 leading-relaxed">
                <p>
                  In the Stellar network, accounts cannot hold or receive any asset other than native XLM (such as USDC, EURC, or custom Soroban tokens) without explicitly opening a <span className="text-white font-bold">Trustline</span> to the issuing account.
                </p>
                <p>
                  If an application attempts to send USDC to an account that does not possess an established trustline, Stellar immediately rejects the payment with the fatal error code <code className="text-red-400 font-mono">op_no_trust</code>. Furthermore, each trustline requires a base reserve of <span className="text-white font-bold">0.5 XLM</span>, which can cause <code className="text-red-400 font-mono">op_low_reserve</code> if unfunded.
                </p>
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 font-mono text-xs text-slate-300">
                  <div className="text-[#00F0FF] font-bold uppercase tracking-wider text-[11px]">[ How Blue Solves This Automatically ]</div>
                  <div>1. Blue conducts a pre-flight simulation before presenting the signing prompt.</div>
                  <div>2. It inspects both the sender and receiver accounts for the target asset code and issuer.</div>
                  <div>3. If the trustline is missing, Blue automatically prepends a <span className="text-white font-bold">changeTrust</span> operation.</div>
                  <div>4. The trustline creation and token transfer execute atomically in a single transaction.</div>
                  <div className="text-emerald-400 font-bold">✓ Tokens always arrive safely with zero failed transactions.</div>
                </div>
              </div>

              {/* Code Samples for Trustlines */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-xs font-mono font-bold text-slate-300 uppercase mb-2">Automated React Pre-Flight</h3>
                  <div className="relative rounded-xl border-2 border-black bg-slate-950 overflow-hidden shadow-[3px_3px_0px_#000]">
                    <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800 bg-black/40">
                      <span className="text-[11px] font-mono font-bold text-slate-400 uppercase">auto-trustline.tsx</span>
                      <button
                        onClick={() => copyCode(CODE_SNIPPETS.trustlineAuto, 8)}
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase px-2.5 py-1 bg-white text-black rounded hover:bg-slate-200 transition"
                      >
                        {copiedIndex === 8 ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
                        <span>{copiedIndex === 8 ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <pre className="p-4 text-xs font-mono text-slate-200 overflow-x-auto selection:bg-[#0052FF] selection:text-white">
                      {CODE_SNIPPETS.trustlineAuto}
                    </pre>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-mono font-bold text-slate-300 uppercase mb-2">Programmatic Trustline Inspection (@blue-stellar/core)</h3>
                  <div className="relative rounded-xl border-2 border-black bg-slate-950 overflow-hidden shadow-[3px_3px_0px_#000]">
                    <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800 bg-black/40">
                      <span className="text-[11px] font-mono font-bold text-slate-400 uppercase">trustline-core.ts</span>
                      <button
                        onClick={() => copyCode(CODE_SNIPPETS.trustlineCore, 9)}
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase px-2.5 py-1 bg-white text-black rounded hover:bg-slate-200 transition"
                      >
                        {copiedIndex === 9 ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
                        <span>{copiedIndex === 9 ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <pre className="p-4 text-xs font-mono text-slate-200 overflow-x-auto selection:bg-[#0052FF] selection:text-white">
                      {CODE_SNIPPETS.trustlineCore}
                    </pre>
                  </div>
                </div>
              </div>
            </section>

            {/* React Hooks API Section */}
            <section id="react-hooks" className="scroll-mt-24 rounded-2xl border-2 border-black bg-slate-900/90 p-6 sm:p-8 shadow-[6px_6px_0px_#000000]">
              <div className="flex items-center gap-2 mb-2">
                <span className="p-1 bg-[#0052FF] text-white rounded-md border border-black"><RadioIcon size={14} /></span>
                <h2 className="text-2xl font-black text-white uppercase tracking-tight">React Hooks API</h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 mb-4 leading-relaxed">
                Interact with the ledger seamlessly through reactive hooks with automatic TanStack Query cache invalidation upon transaction finality:
              </p>

              <div className="relative rounded-xl border-2 border-black bg-slate-950 overflow-hidden shadow-[3px_3px_0px_#000]">
                <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800 bg-black/40">
                  <span className="text-[11px] font-mono font-bold text-slate-400 uppercase">ReactComponent.tsx</span>
                  <button
                    onClick={() => copyCode(CODE_SNIPPETS.reactHooks, 5)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase px-2.5 py-1 bg-white text-black rounded hover:bg-slate-200 transition"
                  >
                    {copiedIndex === 5 ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
                    <span>{copiedIndex === 5 ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <pre className="p-4 text-xs font-mono text-slate-200 overflow-x-auto max-h-80 selection:bg-[#0052FF] selection:text-white">
                  {CODE_SNIPPETS.reactHooks}
                </pre>
              </div>
            </section>

            {/* UI Components & Theming Section */}
            <section id="ui-components" className="scroll-mt-24 rounded-2xl border-2 border-black bg-slate-900/90 p-6 sm:p-8 shadow-[6px_6px_0px_#000000]">
              <div className="flex items-center gap-2 mb-2">
                <span className="p-1 bg-[#0052FF] text-white rounded-md border border-black"><PaletteIcon size={14} /></span>
                <h2 className="text-2xl font-black text-white uppercase tracking-tight">UI Components &amp; Theming</h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 mb-4 leading-relaxed">
                Theme buttons and modal dialogs using CSS custom properties or structured theme objects. Test designs in our interactive <Link href="/playground" className="text-[#00F0FF] underline font-bold">Button Studio</Link>.
              </p>

              <div className="relative rounded-xl border-2 border-black bg-slate-950 overflow-hidden shadow-[3px_3px_0px_#000]">
                <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800 bg-black/40">
                  <span className="text-[11px] font-mono font-bold text-slate-400 uppercase">ConnectButtonTheme.tsx</span>
                  <button
                    onClick={() => copyCode(CODE_SNIPPETS.buttonTheming, 6)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase px-2.5 py-1 bg-white text-black rounded hover:bg-slate-200 transition"
                  >
                    {copiedIndex === 6 ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
                    <span>{copiedIndex === 6 ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <pre className="p-4 text-xs font-mono text-slate-200 overflow-x-auto selection:bg-[#0052FF] selection:text-white">
                  {CODE_SNIPPETS.buttonTheming}
                </pre>
              </div>
            </section>

            {/* Network Configuration Section */}
            <section id="networks" className="scroll-mt-24 rounded-2xl border-2 border-black bg-slate-900/90 p-6 sm:p-8 shadow-[6px_6px_0px_#000000]">
              <div className="flex items-center gap-2 mb-2">
                <span className="p-1 bg-[#0052FF] text-white rounded-md border border-black"><RefreshCwIcon size={14} /></span>
                <h2 className="text-2xl font-black text-white uppercase tracking-tight">Network Configuration</h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 mb-4 leading-relaxed">
                Blue works seamlessly across all Stellar and Soroban networks:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-white font-bold block mb-1">Mainnet (Public)</span>
                  <code className="text-slate-400 text-[11px] break-all">Networks.PUBLIC</code>
                </div>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-white font-bold block mb-1">Testnet</span>
                  <code className="text-slate-400 text-[11px] break-all">Networks.TESTNET</code>
                </div>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-white font-bold block mb-1">Futurenet / Custom</span>
                  <code className="text-slate-400 text-[11px] break-all">Networks.FUTURENET</code>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <footer className="border-t-2 border-black bg-slate-900/90 py-8 text-xs text-slate-400 mt-16 font-mono">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <BlueLogo size={16} shadowOffset={2} />
            <span className="font-black text-white lowercase text-sm">blue</span>
            <span className="text-slate-600">—</span>
            <span>stellar &amp; soroban documentation</span>
          </div>
          <div className="flex items-center gap-5 uppercase text-[11px] font-bold">
            <Link href="/" className="hover:text-white transition">[ home ]</Link>
            <Link href="/playground" className="hover:text-white transition">[ playground ]</Link>
            <a href="https://github.com/blue-stellar" target="_blank" rel="noreferrer" className="hover:text-white transition">[ github ]</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
