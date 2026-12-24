'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAccount } from '@blue-stellar/react';
import { BlueConnectButton, type BlueConnectTheme } from '@blue-stellar/ui';
import { Header } from '../components/Header';
import { SiteFooter } from '../components/SiteFooter';
import { AccountOverview } from '../components/AccountOverview';
import { EcosystemShowcase } from '../components/EcosystemShowcase';
import { FeatureCards } from '../components/FeatureCards';
import { PipelineDemo } from '../components/PipelineDemo';
import { StellarAlignment } from '../components/StellarAlignment';
import { CodeBlock } from '../components/CodeBlock';
import { ArrowRightIcon, CheckIcon, CopyIcon } from '../components/Icons';

const HERO_CONNECT_THEME: BlueConnectTheme = {
  accentColor: '#0052FF',
  borderColor: '#0B0D12',
  borderWidth: '2px',
  borderRadius: '10px',
  boxShadow: '4px 4px 0 0 #0B0D12',
  fontWeight: 700,
  letterSpacing: '0',
  textTransform: 'none',
};

const PRESETS: { name: string; note: string; theme: BlueConnectTheme }[] = [
  {
    name: 'Brutalist',
    note: 'Ink stroke, hard shadow',
    theme: { ...HERO_CONNECT_THEME, borderWidth: '3px', borderRadius: '0px', fontWeight: 800, textTransform: 'uppercase' },
  },
  {
    name: 'Marker',
    note: 'Yellow on ink',
    theme: {
      accentColor: '#FFE14D',
      color: '#0B0D12',
      accentColorForeground: '#0B0D12',
      borderColor: '#0B0D12',
      borderWidth: '2px',
      borderRadius: '999px',
      boxShadow: '3px 3px 0 0 #0B0D12',
      fontWeight: 800,
      textTransform: 'none',
    },
  },
  {
    name: 'Quiet',
    note: 'No stroke, no shadow',
    theme: {
      accentColor: '#0B0D12',
      borderColor: 'transparent',
      borderWidth: '0px',
      borderRadius: '8px',
      boxShadow: 'none',
      fontWeight: 600,
      textTransform: 'none',
    },
  },
];

const HOOK_EXAMPLE = `import { useSendTransaction } from '@blue-stellar/react';

function PayButton({ xdr }: { xdr: string }) {
  const { sendTransactionAsync, isPending } = useSendTransaction();

  return (
    <button
      disabled={isPending}
      onClick={() =>
        sendTransactionAsync({
          xdr,
          sponsor: true, // your relayer pays the fee
          autoPrependTrustline: {
            assetCode: 'USDC',
            assetIssuer: USDC_ISSUER,
          },
        })
      }
    >
      Pay 25 USDC
    </button>
  );
}`;

const INSTALL = 'pnpm add @blue-stellar/react @blue-stellar/ui';

function InstallChip() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(INSTALL);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          // ignore
        }
      }}
      className="group mt-8 inline-flex max-w-full items-center gap-3 rounded-lg border-2 border-ink bg-code px-4 py-2.5 font-mono text-[13px] text-code-text shadow-hard-sm transition-transform active:translate-x-0.5 active:translate-y-0.5"
      aria-label={`Copy install command: ${INSTALL}`}
    >
      <span className="text-code-muted">$</span>
      <span className="truncate">{INSTALL}</span>
      <span className="text-code-muted group-hover:text-code-text">
        {copied ? <CheckIcon size={14} className="text-[#6ee7a8]" /> : <CopyIcon size={14} />}
      </span>
    </button>
  );
}

const PIPELINE_POINTS = [
  ['Simulates first', 'Soroban calls get their footprint, resource fee and auth before anyone signs.'],
  ['Shows what moves', 'Balance diffs from the simulation, ready for a confirm screen.'],
  ['Signs the right way', 'Wallets sign the envelope; passkeys sign their Soroban authorization.'],
  ['Waits for the ledger', 'Retries congestion, then refreshes every balance hook on success.'],
];

export default function Home() {
  const { isConnected } = useAccount();

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6">
        {/* Hero */}
        <section className="grid grid-cols-[minmax(0,1fr)] items-center gap-14 pb-20 pt-14 sm:pt-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-surface px-3 py-1 font-mono text-[11px] font-semibold">
              <span className="h-2 w-2 rounded-full bg-go" aria-hidden="true" />
              TypeScript SDK for Stellar + Soroban
            </p>

            <h1 className="mt-6 font-display text-[clamp(3rem,8vw,5.6rem)] font-extrabold leading-[0.9] tracking-[-0.045em]">
              Just connect.
              <br />
              <span className="relative inline-block">
                <span className="relative z-10 text-blue">blue</span>
                <span className="absolute inset-x-[-0.06em] bottom-[0.08em] h-[0.28em] bg-marker" aria-hidden="true" />
              </span>{' '}
              handles the rest.
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">
              Passkey accounts instead of seed phrases, fees paid by your app, trustlines sorted before signing, and React
              hooks that know when the ledger moves.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              {!isConnected && <BlueConnectButton label="Try it: connect" theme={HERO_CONNECT_THEME} />}
              <Link href="/docs" className="btn btn-secondary">
                Read the docs <ArrowRightIcon size={16} />
              </Link>
            </div>

            <InstallChip />
          </div>

          <PipelineDemo />
        </section>

        {/* Connected account */}
        {isConnected && (
          <div className="pb-20">
            <AccountOverview />
          </div>
        )}
      </main>

      {/* Ink band */}
      <section aria-label="At a glance" className="border-y-2 border-ink bg-blue text-white">
        <dl className="mx-auto grid max-w-6xl divide-y-2 divide-ink px-4 sm:grid-cols-3 sm:divide-x-2 sm:divide-y-0 sm:px-6">
          {[
            ['0', 'seed phrases to write down'],
            ['0 XLM', 'your users need for fees'],
            ['1 hook', 'from connect to confirmed'],
          ].map(([value, label]) => (
            <div key={label} className="py-8 sm:px-8 sm:first:pl-0">
              <dt className="sr-only">{label}</dt>
              <dd className="font-display text-5xl font-extrabold tracking-[-0.04em]">{value}</dd>
              <dd className="mt-1 text-sm font-medium text-white/80">{label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <main className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        {/* Features */}
        <section aria-labelledby="features-heading" className="pt-24">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">What’s in the box</p>
              <h2 id="features-heading" className="mt-3 max-w-2xl font-display text-4xl font-extrabold leading-[1] tracking-[-0.035em] sm:text-5xl">
                Everything between “connect” and “confirmed”.
              </h2>
            </div>
            <Link href="/docs" className="link shrink-0 text-sm">
              Package overview
            </Link>
          </div>
          <FeatureCards />
        </section>

        {/* One hook */}
        <section aria-labelledby="hook-heading" className="grid grid-cols-[minmax(0,1fr)] gap-12 pt-28 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center">
          <div>
            <p className="eyebrow normal-case tracking-normal">@blue-stellar/react</p>
            <h2 id="hook-heading" className="mt-3 font-display text-4xl font-extrabold leading-[1] tracking-[-0.035em] sm:text-5xl">
              One hook. The whole pipeline.
            </h2>
            <ul className="mt-8 space-y-5">
              {PIPELINE_POINTS.map(([title, body]) => (
                <li key={title} className="flex gap-4">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 border-ink bg-marker" aria-hidden="true">
                    <CheckIcon size={11} strokeWidth={3.5} />
                  </span>
                  <p className="text-[15px] leading-relaxed text-ink-soft">
                    <strong className="font-semibold text-ink">{title}.</strong> {body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <CodeBlock filename="PayButton.tsx" code={HOOK_EXAMPLE} />
        </section>

        {/* Ecosystem showcase (SnowMotion) */}
        <EcosystemShowcase />

        {/* Stellar protocol alignment & open source */}
        <StellarAlignment />

        {/* Button studio teaser */}
        <section aria-labelledby="studio-heading" className="pt-28">
          <div className="card overflow-hidden">
            <div className="grid lg:grid-cols-[1fr_1.2fr]">
              <div className="border-b-2 border-ink p-8 sm:p-10 lg:border-b-0 lg:border-r-2">
                <p className="eyebrow normal-case tracking-normal">@blue-stellar/ui</p>
                <h2 id="studio-heading" className="mt-3 font-display text-4xl font-extrabold leading-[1] tracking-[-0.035em]">
                  Make the button yours.
                </h2>
                <p className="mt-4 max-w-md leading-relaxed text-ink-soft">
                  Stroke, radius, shadow, color and type are all theme props. Design one in the studio and copy the code
                  for React, Tailwind or plain CSS variables.
                </p>
                <Link href="/playground" className="btn btn-primary mt-8">
                  Open the button studio <ArrowRightIcon size={16} />
                </Link>
              </div>
              <div className="grid gap-[2px] bg-ink sm:grid-cols-3">
                {PRESETS.map((preset) => (
                  <div
                    key={preset.name}
                    className="flex flex-col justify-between gap-10 bg-paper p-6"
                    style={{
                      backgroundImage: 'radial-gradient(rgba(11,13,18,0.18) 1px, transparent 1px)',
                      backgroundSize: '14px 14px',
                    }}
                  >
                    <div>
                      <div className="font-display text-lg font-bold">{preset.name}</div>
                      <div className="font-mono text-[11px] text-ink-soft">{preset.note}</div>
                    </div>
                    <div>
                      <BlueConnectButton label="Connect" theme={preset.theme} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
