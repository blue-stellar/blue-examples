'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Header } from '../../components/Header';
import { SiteFooter } from '../../components/SiteFooter';
import { PageIntro } from '../../components/PageIntro';
import { CodeBlock } from '../../components/CodeBlock';
import { PASSKEY_DEPLOYER, PASSKEY_WASM_HASH } from '../../lib/passkey-config';
import {
  KeyIcon,
  ZapIcon,
  RefreshCwIcon,
  RadioIcon,
  PaletteIcon,
  LayersIcon,
  TerminalIcon,
  RocketIcon,
  ExternalLinkIcon,
} from '../../components/Icons';

const SECTIONS = [
  { id: 'quickstart', title: 'Quick start', icon: TerminalIcon },
  { id: 'packages', title: 'Packages', icon: LayersIcon },
  { id: 'stellar-architecture', title: 'Stellar architecture', icon: KeyIcon },
  { id: 'passkeys', title: 'Passkey accounts', icon: KeyIcon },
  { id: 'gasless', title: 'Fee sponsorship', icon: ZapIcon },
  { id: 'trustlines', title: 'Trustlines', icon: RefreshCwIcon },
  { id: 'react-hooks', title: 'React hooks', icon: RadioIcon },
  { id: 'ui-components', title: 'UI & theming', icon: PaletteIcon },
  { id: 'networks', title: 'Networks', icon: LayersIcon },
  { id: 'ecosystem', title: 'Ecosystem & OSS', icon: RocketIcon },
] as const;

const SNOWMOTION_CONTRACT = 'CAIJ4UINZD3OWUE5LPUZV76M4UWEG47KGOT3ILB2HLXAE2WDXBDQWCJW';

const REPOS = [
  ['blue-core', 'Core SDK, trustlines, fee bumps, SEP-41 simulation'],
  ['blue-passkey', 'WebAuthn connector & Rust Soroban smart account'],
  ['blue-react', 'React provider & TanStack Query ledger hooks'],
  ['blue-ui', 'Accessible ConnectModal, AccountModal & TxPreviewModal'],
  ['blue-examples', 'Live Next.js showcase, docs & relayer API routes'],
] as const;

const USDC_ISSUER = 'GA5ZSEJYB37JRC5AVCIA5MOP4RHTM335X2KGX3IHOJAPP5RE34K4KZVN';

const CODE = {
  install: `pnpm add @blue-stellar/core @blue-stellar/react @blue-stellar/ui \\
  @blue-stellar/passkey @stellar/stellar-sdk @tanstack/react-query`,

  providers: `'use client';
import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BlueClient, StellarWalletsKitAdapter } from '@blue-stellar/core';
import { PasskeyConnector } from '@blue-stellar/passkey';
import { BlueProvider } from '@blue-stellar/react';
import { Networks } from '@stellar/stellar-sdk';
import '@blue-stellar/ui/styles.css';

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  const [client] = useState(
    () =>
      new BlueClient({
        rpcUrl: 'https://soroban-testnet.stellar.org',
        networkPassphrase: Networks.TESTNET,
        sponsorUrl: '/api/sponsor', // optional: your fee-bump relayer
        connectors: [
          new PasskeyConnector({ /* see "Passkey accounts" */ }),
          new StellarWalletsKitAdapter({ name: 'Freighter / browser wallets' }),
        ],
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <BlueProvider client={client}>{children}</BlueProvider>
    </QueryClientProvider>
  );
}`,

  passkey: `import { PasskeyConnector } from '@blue-stellar/passkey';
import { Networks } from '@stellar/stellar-sdk';

const passkey = new PasskeyConnector({
  rpName: 'My Stellar app',
  networkPassphrase: Networks.TESTNET,
  rpcUrl: 'https://soroban-testnet.stellar.org',
  // From \`pnpm deploy:contract\` in blue-passkey: uploads the WASM once.
  wasmHash: process.env.NEXT_PUBLIC_PASSKEY_WASM_HASH!,
  deployerAddress: 'G...', // account your backend deploys from
  // Each new passkey gets its own smart account. Your backend wraps
  // request.operationXdr in a transaction, simulates, signs and submits it.
  deploy: async (request) => {
    const res = await fetch('/api/deploy-account', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
    });
    if (!res.ok) throw new Error(await res.text());
  },
});

// Registers a passkey (Face ID / Touch ID) and deploys the account.
const { address } = await passkey.connect(); // C...`,

  sponsorClient: `import { useSendTransaction } from '@blue-stellar/react';

const { sendTransactionAsync, isPending } = useSendTransaction();

const result = await sendTransactionAsync({
  xdr: unsignedTxXdr,
  // Uses sponsorUrl / sponsorSigner from your BlueClient config.
  sponsor: true,
});

console.log(result.status, result.hash); // 'SUCCESS', '3f9a…'`,

  sponsorServer: `// app/api/sponsor/route.ts
import { createFeeBumpTransaction } from '@blue-stellar/core';
import { Keypair, Networks } from '@stellar/stellar-sdk';

const sponsor = Keypair.fromSecret(process.env.STELLAR_SPONSOR_SECRET_KEY!);
const MAX_TOTAL_FEE = 10_000_000n; // 1 XLM, incl. Soroban resource fees

export async function POST(req: Request) {
  // Authenticate the caller and rate-limit here: this key pays real fees.
  const { innerTxXdr } = await req.json();

  const feeBump = createFeeBumpTransaction({
    innerTx: innerTxXdr,
    sponsorKeypair: sponsor,
    fee: '500', // base fee per operation, in stroops
    networkPassphrase: Networks.TESTNET,
  });

  if (BigInt(feeBump.fee) > MAX_TOTAL_FEE) {
    return Response.json({ error: 'Fee above sponsor limit' }, { status: 400 });
  }
  return Response.json({ feeBumpTxXdr: feeBump.toXDR() });
}`,

  trustlineAuto: `const result = await sendTransactionAsync({
  xdr: paymentXdr,
  // Adds changeTrust first if the account has no USDC trustline.
  autoPrependTrustline: {
    assetCode: 'USDC',
    assetIssuer: '${USDC_ISSUER}',
  },
  sponsor: true,
});`,

  trustlineCore: `import {
  prependTrustlineIfMissing,
  InsufficientReserveError,
} from '@blue-stellar/core';

const check = await client.ensureTrustline({
  account: 'G...',
  assetCode: 'USDC',
  assetIssuer: '${USDC_ISSUER}',
});

if (!check.exists) {
  console.log(\`Needs \${check.minReserveRequiredXlm} XLM in reserve\`);
}

try {
  tx = prependTrustlineIfMissing(tx, check, client.getNetworkPassphrase());
} catch (err) {
  if (err instanceof InsufficientReserveError) {
    console.log(\`Short by \${err.deficit} XLM\`);
  }
}`,

  hooks: `import { useAccount, useBalance, useSendTransaction } from '@blue-stellar/react';

export function Wallet({ paymentXdr }: { paymentXdr: string }) {
  const { address, isConnected, accountType } = useAccount();
  const { data: xlm, isLoading } = useBalance({ watch: true });
  const { sendTransactionAsync, isPending } = useSendTransaction();

  if (!isConnected) return null;

  return (
    <div>
      <p>{address} ({accountType})</p>
      <p>{isLoading ? 'Loading…' : \`\${xlm?.formatted} XLM\`}</p>
      <button
        disabled={isPending}
        onClick={() => sendTransactionAsync({ xdr: paymentXdr, sponsor: true })}
      >
        Send
      </button>
    </div>
  );
}`,

  theming: `import { BlueConnectButton } from '@blue-stellar/ui';

<BlueConnectButton
  label="Connect"
  theme={{
    accentColor: '#0052FF',
    accentColorForeground: '#FFFFFF',
    borderColor: '#0B0D12',
    borderWidth: '2px',
    borderRadius: '10px',
    boxShadow: '4px 4px 0 0 #0B0D12',
    fontWeight: 700,
    textTransform: 'none',
  }}
/>`,
};

const PACKAGES = [
  ['core', 'BlueClient, wallet connectors, simulation and balance diffs, trustline checks, fee-bump helpers and typed errors. No React.'],
  ['passkey', 'WebAuthn passkey connector and the Soroban smart-account contract that verifies secp256r1 signatures.'],
  ['react', 'BlueProvider plus useAccount, useConnect, useBalance and useSendTransaction on TanStack Query.'],
  ['ui', 'BlueConnectButton, a passkey-first connect modal, an account modal and a transaction preview, themeable with CSS variables.'],
];

/** The last section whose heading has scrolled past the sticky header. */
function useActiveSection() {
  const [active, setActive] = useState<string>(SECTIONS[0].id);
  useEffect(() => {
    const update = () => {
      let current: string = SECTIONS[0].id;
      for (const { id } of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      // At the very bottom, the last section wins even if it is short.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = SECTIONS[SECTIONS.length - 1].id;
      }
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('hashchange', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('hashchange', update);
    };
  }, []);
  return active;
}

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 border-t-2 border-ink pt-10">
      <p className="eyebrow normal-case tracking-normal">{eyebrow}</p>
      <h2 id={`${id}-title`} className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
        {title}
      </h2>
      <div className="mt-5 space-y-5 text-[15px] leading-relaxed text-ink-soft [&_strong]:font-semibold [&_strong]:text-ink">
        {children}
      </div>
    </section>
  );
}

function Steps({ title, items, outcome }: { title: string; items: React.ReactNode[]; outcome?: string }) {
  return (
    <div className="rounded-xl border-2 border-ink bg-surface p-5 shadow-hard-sm">
      <p className="eyebrow">{title}</p>
      <ol className="mt-4 space-y-3">
        {items.map((item, i) => (
          <li key={i} className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-ink bg-paper font-mono text-[11px] font-bold text-ink">
              {i + 1}
            </span>
            <span className="pt-0.5">{item}</span>
          </li>
        ))}
      </ol>
      {outcome && (
        <p className="mt-4 rounded-lg border-2 border-go bg-go-tint px-3 py-2 text-sm font-semibold text-go">{outcome}</p>
      )}
    </div>
  );
}

function Note({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border-2 border-ink bg-marker/60 px-4 py-3 text-sm text-ink">
      <strong>Note: </strong>
      {children}
    </div>
  );
}

function Sub({ children }: { children: React.ReactNode }) {
  return <h3 className="pt-2 font-display text-lg font-bold tracking-[-0.01em] text-ink">{children}</h3>;
}

export default function DocsPage() {
  const active = useActiveSection();

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6">
        <PageIntro crumb="docs" title="Documentation">
          Add passkey accounts, sponsored fees and automatic trustlines to a Stellar or Soroban app, then read ledger
          state through React hooks.
        </PageIntro>

        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-12 pb-8 lg:grid-cols-[220px_minmax(0,1fr)]">
          <aside className="sticky top-24 hidden lg:block">
            <p className="eyebrow mb-3">On this page</p>
            <nav aria-label="Documentation sections" className="space-y-0.5 border-l-2 border-hair">
              {SECTIONS.map((s) => {
                const isActive = active === s.id;
                return (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`-ml-[2px] flex items-center gap-2.5 border-l-2 py-1.5 pl-4 text-sm transition-colors ${
                      isActive ? 'border-blue font-semibold text-ink' : 'border-transparent text-ink-soft hover:text-ink'
                    }`}
                  >
                    <s.icon size={14} className={isActive ? 'text-blue' : 'text-ink-faint'} />
                    {s.title}
                  </a>
                );
              })}
            </nav>
          </aside>

          <div className="min-w-0 max-w-3xl space-y-16">
            <Section id="quickstart" eyebrow="01" title="Quick start">
              <p>Install the packages you need. Only core is required; the rest build on it.</p>
              <CodeBlock filename="terminal" code={CODE.install} />
              <p>
                Create one <code className="code-inline">BlueClient</code> with your RPC, network and connectors, and wrap
                your app in <code className="code-inline">BlueProvider</code>.
              </p>
              <CodeBlock filename="app/providers.tsx" code={CODE.providers} maxHeight={460} />
            </Section>

            <Section id="packages" eyebrow="02" title="Packages">
              <p>
                Four npm packages, each in its own repository under{' '}
                <a className="link" href="https://github.com/blue-stellar" target="_blank" rel="noreferrer">
                  blue-stellar
                </a>
                , plus this example app.
              </p>
              <div className="grid gap-[2px] overflow-hidden rounded-xl border-2 border-ink bg-ink sm:grid-cols-2">
                {PACKAGES.map(([name, body]) => (
                  <div key={name} className="bg-surface p-5">
                    <a
                      href={`https://www.npmjs.com/package/@blue-stellar/${name}`}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-sm font-semibold text-blue hover:underline"
                    >
                      @blue-stellar/{name}
                    </a>
                    <p className="mt-2 text-sm leading-relaxed">{body}</p>
                  </div>
                ))}
              </div>
            </Section>

            <Section id="stellar-architecture" eyebrow="Stellar & Soroban" title="Stellar protocol alignment">
              <p>
                Blue is designed around Stellar’s native ledger and Soroban host primitives rather than wrapping an EVM
                abstraction. Every layer maps directly to a Stellar CAP or SEP standard:
              </p>
              <div className="overflow-hidden rounded-xl border-2 border-ink bg-surface">
                {[
                  [
                    'CAP-0051 · secp256r1',
                    'Soroban SmartAccount implements CustomAccountInterface::__check_auth with env.crypto().secp256r1_verify, enforcing UP+UV flags, low-S ECDSA normalization, and exact base64url(signature_payload) challenge binding.',
                  ],
                  [
                    'CAP-0015 · Fee-Bump',
                    'Consensus-native fee sponsorship wraps inner transactions in FeeBumpTransaction envelopes so relayers pay network and Soroban resource fees with zero paymaster contract overhead.',
                  ],
                  [
                    'Trustlines & 0.5 XLM Reserves',
                    'Reads account subentries, selling liabilities, and sponsoring/sponsored counts from Horizon or Soroban RPC getLedgerEntries to prepend changeTrust or surface exact reserve deficits.',
                  ],
                  [
                    'SEP-41 & SAC Unification',
                    'Parses Soroban diagnostic transfer events into human-readable balance diffs and resolves both classic G… accounts and Soroban C… smart-account balances seamlessly.',
                  ],
                  [
                    'State Archival & TTL',
                    'Smart-account instance storage automatically extends its TTL to ~60 days (1,036,800 ledgers) whenever remaining lifetime drops below ~30 days (518,400 ledgers).',
                  ],
                ].map(([spec, desc], i) => (
                  <div
                    key={spec}
                    className={`grid gap-1 px-4 py-3.5 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-4 ${i ? 'border-t border-hair' : ''}`}
                  >
                    <code className="font-mono text-xs font-bold text-ink">{spec}</code>
                    <span className="text-sm">{desc}</span>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border-2 border-ink bg-paper p-4 font-mono text-xs space-y-2">
                <div>
                  <strong className="text-ink">Verified Testnet WASM Hash:</strong>{' '}
                  <span className="break-all text-blue">{PASSKEY_WASM_HASH}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <strong className="text-ink">Testnet Deployer:</strong>
                  <a
                    href={`https://stellar.expert/explorer/testnet/account/${PASSKEY_DEPLOYER}`}
                    target="_blank"
                    rel="noreferrer"
                    className="link inline-flex items-center gap-1 break-all"
                  >
                    {PASSKEY_DEPLOYER} <ExternalLinkIcon size={11} />
                  </a>
                </div>
              </div>
            </Section>

            <Section id="passkeys" eyebrow="@blue-stellar/passkey" title="Passkey accounts">
              <p>
                A passkey account is a Soroban smart contract that trusts one WebAuthn key. Users approve with Face ID,
                Touch ID or a security key; the contract checks the <strong>secp256r1</strong> signature on-chain with{' '}
                <code className="code-inline">secp256r1_verify</code>, and requires the signed challenge to equal the
                exact authorization being approved, so a signature can’t be replayed for anything else.
              </p>
              <Steps
                title="Setting one up"
                items={[
                  <>Upload the contract WASM once per network and keep its hash.</>,
                  <>
                    On first connect, the browser creates a passkey and Blue derives the account address from your
                    deployer and the credential.
                  </>,
                  <>
                    Your <code className="code-inline">deploy</code> callback deploys the account with the passkey’s
                    public key as its constructor argument.
                  </>,
                ]}
              />
              <CodeBlock filename="passkey.ts" code={CODE.passkey} maxHeight={460} />
              <Note>
                A contract account authorizes Soroban calls but can’t sign a transaction envelope, so passkey
                transactions need a relayer to be the transaction source. Blue requires <code className="code-inline">sponsorUrl</code>{' '}
                or <code className="code-inline">sponsorSigner</code> for them.
              </Note>
            </Section>

            <Section id="gasless" eyebrow="@blue-stellar/core" title="Fee sponsorship">
              <p>
                New users often have no XLM to pay fees. Stellar’s <strong>fee-bump transactions</strong> (CAP-15) let
                another account pay the fee for a transaction it didn’t create, with no paymaster contract involved.
              </p>
              <Steps
                title="What happens on send"
                items={[
                  <>The user signs the transaction with their wallet or passkey.</>,
                  <>
                    Blue posts the signed transaction to your <code className="code-inline">sponsorUrl</code> (or calls
                    your <code className="code-inline">sponsorSigner</code>).
                  </>,
                  <>Your relayer wraps it in a fee bump, signs as fee source and returns it.</>,
                  <>Blue checks it really is a fee bump, submits it and waits for the ledger.</>,
                ]}
                outcome="The user pays 0 XLM in fees."
              />
              <Sub>In your app</Sub>
              <CodeBlock filename="Checkout.tsx" code={CODE.sponsorClient} />
              <Sub>On your server</Sub>
              <CodeBlock filename="app/api/sponsor/route.ts" code={CODE.sponsorServer} maxHeight={460} />
              <Note>
                Your sponsor key pays real fees. Cap the total fee, authenticate callers and rate-limit the endpoint, as
                the example app’s <code className="code-inline">/api/sponsor</code> route does.
              </Note>
            </Section>

            <Section id="trustlines" eyebrow="@blue-stellar/core" title="Trustlines">
              <p>
                A Stellar account can only hold an asset like USDC after opening a <strong>trustline</strong> to its
                issuer, and each trustline locks <strong>0.5 XLM</strong> of reserve. Sending to an account without one
                fails with <code className="code-inline">op_no_trust</code>.
              </p>
              <Steps
                title="What Blue checks before signing"
                items={[
                  <>Whether the source account already trusts the asset (over Horizon or RPC).</>,
                  <>Whether it can afford another reserve, counting liabilities and sponsored entries.</>,
                  <>
                    If not trusted, it prepends <code className="code-inline">changeTrust</code> to classic payments, or
                    throws <code className="code-inline">InsufficientReserveError</code> with the exact deficit.
                  </>,
                ]}
              />
              <Sub>Automatic, in the hook</Sub>
              <CodeBlock filename="send-usdc.ts" code={CODE.trustlineAuto} />
              <Sub>By hand, with core</Sub>
              <CodeBlock filename="trustline.ts" code={CODE.trustlineCore} maxHeight={460} />
              <Note>
                Soroban transactions may contain only one operation, so Blue won’t add a trustline to them. Open it in a
                separate transaction first. Contract (<code className="code-inline">C…</code>) accounts don’t need
                trustlines.
              </Note>
            </Section>

            <Section id="react-hooks" eyebrow="@blue-stellar/react" title="React hooks">
              <p>
                Hooks read from the provider’s client and cache through TanStack Query. A successful{' '}
                <code className="code-inline">useSendTransaction</code> refreshes every balance query, and{' '}
                <code className="code-inline">useBalance</code> works for passkey accounts too.
              </p>
              <div className="overflow-hidden rounded-xl border-2 border-ink bg-surface">
                {[
                  ['useAccount()', 'address, accountType, isConnected, connector, network'],
                  ['useConnect() / useDisconnect()', 'connect by connector id; remembers the last one'],
                  ['useBalance({ assetCode, assetIssuer, watch })', 'XLM or any classic asset, as exact strings'],
                  ['useSendTransaction()', 'simulate → trustline → sign → sponsor → submit → confirm'],
                ].map(([hook, desc], i) => (
                  <div key={hook} className={`grid gap-1 px-4 py-3 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] sm:gap-4 ${i ? 'border-t border-hair' : ''}`}>
                    <code className="font-mono text-[13px] font-semibold text-ink">{hook}</code>
                    <span className="text-sm">{desc}</span>
                  </div>
                ))}
              </div>
              <CodeBlock filename="Wallet.tsx" code={CODE.hooks} maxHeight={460} />
            </Section>

            <Section id="ui-components" eyebrow="@blue-stellar/ui" title="UI & theming">
              <p>
                <code className="code-inline">BlueConnectButton</code> opens a modal that offers a passkey first and
                lists detected browser wallets below. Every visual property is a theme prop or CSS variable. Try them in
                the{' '}
                <Link href="/playground" className="link">
                  button studio
                </Link>
                .
              </p>
              <CodeBlock filename="ConnectButton.tsx" code={CODE.theming} />
            </Section>

            <Section id="networks" eyebrow="@stellar/stellar-sdk" title="Networks">
              <p>
                Pass the network passphrase and a matching Soroban RPC URL to <code className="code-inline">BlueClient</code>.
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  ['Mainnet', 'Networks.PUBLIC', 'Use your RPC provider’s URL'],
                  ['Testnet', 'Networks.TESTNET', 'soroban-testnet.stellar.org'],
                  ['Futurenet / local', 'Networks.FUTURENET', 'or Networks.STANDALONE'],
                ].map(([name, constant, hint]) => (
                  <div key={name} className="rounded-xl border-2 border-ink bg-surface p-4">
                    <div className="font-display font-bold text-ink">{name}</div>
                    <code className="mt-1 block font-mono text-xs text-blue">{constant}</code>
                    <div className="mt-2 text-xs">{hint}</div>
                  </div>
                ))}
              </div>
            </Section>

            <Section id="ecosystem" eyebrow="Production & Open Source" title="Ecosystem & contributing">
              <Sub>Featured reference app: SnowMotion</Sub>
              <p>
                <a href="https://github.com/QreeGames/snowmotion" target="_blank" rel="noreferrer" className="link">
                  SnowMotion
                </a>{' '}
                is an open-source, 60 FPS Web3 arcade game built on Stellar and Soroban that integrates all four{' '}
                <code className="code-inline">@blue-stellar/*</code> npm packages in production on Stellar Testnet:
              </p>
              <div className="rounded-xl border-2 border-ink bg-surface p-5 shadow-hard-sm space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-display text-lg font-extrabold text-ink">QreeGames / snowmotion</div>
                  <div className="flex flex-wrap gap-3 text-xs font-semibold">
                    <a href="https://snowmotion.vercel.app" target="_blank" rel="noreferrer" className="link">
                      Live app ↗
                    </a>
                    <a href="https://github.com/QreeGames/snowmotion" target="_blank" rel="noreferrer" className="link">
                      GitHub ↗
                    </a>
                    <a
                      href={`https://stellar.expert/explorer/testnet/contract/${SNOWMOTION_CONTRACT}`}
                      target="_blank"
                      rel="noreferrer"
                      className="link"
                    >
                      Soroban contract ↗
                    </a>
                  </div>
                </div>
                <ul className="space-y-1.5 text-sm">
                  <li>
                    • <strong>Client &amp; Connectors:</strong>{' '}
                    <a
                      href="https://github.com/QreeGames/snowmotion/blob/master/frontend/src/config/blueConfig.ts"
                      target="_blank"
                      rel="noreferrer"
                      className="link"
                    >
                      blueConfig.ts
                    </a>{' '}
                    wires <code className="code-inline">PasskeyConnector</code> +{' '}
                    <code className="code-inline">StellarWalletsKitAdapter</code> with a custom Neo-Brutalist theme.
                  </li>
                  <li>
                    • <strong>React State &amp; Modals:</strong>{' '}
                    <a
                      href="https://github.com/QreeGames/snowmotion/blob/master/frontend/src/providers/BlueStellarProvider.tsx"
                      target="_blank"
                      rel="noreferrer"
                      className="link"
                    >
                      BlueStellarProvider.tsx
                    </a>{' '}
                    and{' '}
                    <a
                      href="https://github.com/QreeGames/snowmotion/blob/master/frontend/src/components/StellarWalletModal.tsx"
                      target="_blank"
                      rel="noreferrer"
                      className="link"
                    >
                      StellarWalletModal.tsx
                    </a>{' '}
                    use <code className="code-inline">BlueProvider</code>, <code className="code-inline">useAccount</code>,{' '}
                    <code className="code-inline">BlueConnectModal</code>, and{' '}
                    <code className="code-inline">BlueAccountModal</code>.
                  </li>
                  <li>
                    • <strong>Gasless Smart-Account Deployment:</strong>{' '}
                    <a
                      href="https://github.com/QreeGames/snowmotion/blob/master/backend/routes/passkeyRoutes.js"
                      target="_blank"
                      rel="noreferrer"
                      className="link"
                    >
                      passkeyRoutes.js
                    </a>{' '}
                    reconstructs <code className="code-inline">createCustomContract</code> server-side with{' '}
                    <code className="code-inline">@blue-stellar/passkey</code>.
                  </li>
                </ul>
              </div>

              <Sub>Open-source repositories &amp; issues</Sub>
              <p>
                All five Project Blue repositories are MIT licensed with <code className="code-inline">dev</code> as the
                integration branch, automated CI, security policies, and scoped contributor issues:
              </p>
              <div className="overflow-hidden rounded-xl border-2 border-ink bg-surface">
                {REPOS.map(([repo, desc], i) => (
                  <div
                    key={repo}
                    className={`flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between ${i ? 'border-t border-hair' : ''}`}
                  >
                    <div>
                      <a
                        href={`https://github.com/blue-stellar/${repo}`}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-sm font-bold text-blue hover:underline"
                      >
                        blue-stellar/{repo}
                      </a>
                      <div className="text-xs text-ink-soft">{desc}</div>
                    </div>
                    <div className="flex shrink-0 gap-3 font-mono text-xs">
                      <a
                        href={`https://github.com/blue-stellar/${repo}/issues`}
                        target="_blank"
                        rel="noreferrer"
                        className="link"
                      >
                        Issues
                      </a>
                      <a
                        href={`https://github.com/blue-stellar/${repo}/blob/dev/CONTRIBUTING.md`}
                        target="_blank"
                        rel="noreferrer"
                        className="link"
                      >
                        Contributing
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
