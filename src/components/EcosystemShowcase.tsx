'use client';

import React from 'react';
import { ArrowRightIcon, ExternalLinkIcon, GithubIcon } from './Icons';
import { PASSKEY_WASM_HASH } from '../lib/passkey-config';

const SNOWMOTION_CONTRACT = 'CAIJ4UINZD3OWUE5LPUZV76M4UWEG47KGOT3ILB2HLXAE2WDXBDQWCJW';

const SNOWMOTION_PACKAGES = [
  '@blue-stellar/core',
  '@blue-stellar/passkey',
  '@blue-stellar/react',
  '@blue-stellar/ui',
];

const INTEGRATION_ROWS = [
  {
    layer: 'React provider',
    detail: 'BlueProvider + useAccount synced to gameplay state',
    file: 'BlueStellarProvider.tsx',
    href: 'https://github.com/QreeGames/snowmotion/blob/master/frontend/src/providers/BlueStellarProvider.tsx',
  },
  {
    layer: 'Wallet & passkey UI',
    detail: 'BlueConnectModal + BlueAccountModal with custom theme',
    file: 'StellarWalletModal.tsx',
    href: 'https://github.com/QreeGames/snowmotion/blob/master/frontend/src/components/StellarWalletModal.tsx',
  },
  {
    layer: 'Gasless passkey deploy',
    detail: 'buildDeploySmartAccountOperation + deriveSmartAccountAddress',
    file: 'passkeyRoutes.js',
    href: 'https://github.com/QreeGames/snowmotion/blob/master/backend/routes/passkeyRoutes.js',
  },
  {
    layer: 'Soroban contract',
    detail: 'On-chain leaderboards, player stats & achievement badges',
    file: `${SNOWMOTION_CONTRACT.slice(0, 6)}…${SNOWMOTION_CONTRACT.slice(-4)}`,
    href: `https://stellar.expert/explorer/testnet/contract/${SNOWMOTION_CONTRACT}`,
  },
];

export function EcosystemShowcase() {
  return (
    <section aria-labelledby="ecosystem-heading" className="pt-28">
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Built with blue · Live on Stellar</p>
          <h2
            id="ecosystem-heading"
            className="mt-3 max-w-2xl font-display text-4xl font-extrabold leading-[1] tracking-[-0.035em] sm:text-5xl"
          >
            Shipped in the Stellar ecosystem.
          </h2>
        </div>
        <a
          href="https://github.com/blue-stellar/blue-examples/issues/new?template=feature_request.yml"
          target="_blank"
          rel="noreferrer"
          className="link shrink-0 text-sm"
        >
          List your Stellar app ↗
        </a>
      </div>

      <article className="card overflow-hidden">
        <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          {/* Left: SnowMotion overview */}
          <div className="flex flex-col justify-between border-b-2 border-ink p-7 sm:p-9 lg:border-b-0 lg:border-r-2">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-go-tint px-2.5 py-0.5 font-mono text-[11px] font-bold text-go">
                  <span className="h-2 w-2 rounded-full bg-go" aria-hidden="true" />
                  Live on Stellar Testnet
                </span>
                <span className="rounded-full border-2 border-ink bg-marker px-2.5 py-0.5 font-mono text-[11px] font-bold text-ink">
                  Web3 Arcade · MIT
                </span>
              </div>

              <h3 className="mt-5 font-display text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
                SnowMotion
              </h3>

              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-soft">
                An open-source, 60 FPS Web3 arcade game built natively on <strong className="font-semibold text-ink">Stellar</strong>{' '}
                and <strong className="font-semibold text-ink">Soroban</strong> by{' '}
                <a
                  href="https://github.com/QreeGames/snowmotion"
                  target="_blank"
                  rel="noreferrer"
                  className="link"
                >
                  QreeGames
                </a>
                . Players onboard with biometric WebAuthn passkeys (deployed gaslessly as Soroban{' '}
                <code className="code-inline">C…</code> smart accounts) or connect Freighter, Albedo, xBull, and LOBSTR,
                submitting tamper-proof scores to an on-chain Soroban leaderboard.
              </p>

              <div className="mt-6 flex flex-wrap gap-2" aria-label="Blue packages used by SnowMotion">
                {SNOWMOTION_PACKAGES.map((pkg) => (
                  <a
                    key={pkg}
                    href={`https://www.npmjs.com/package/${pkg}`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-md border border-hair bg-paper px-2.5 py-1 font-mono text-[11px] font-semibold text-ink transition-colors hover:border-ink hover:bg-blue-tint"
                  >
                    {pkg}
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="https://snowmotion.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                Play SnowMotion <ArrowRightIcon size={15} />
              </a>
              <a
                href="https://github.com/QreeGames/snowmotion"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <GithubIcon size={15} /> Source code
              </a>
            </div>
          </div>

          {/* Right: Integration breakdown */}
          <div className="flex flex-col justify-between bg-paper p-7 sm:p-9">
            <div>
              <div className="flex items-center justify-between gap-2 border-b-2 border-dashed border-hair pb-4">
                <span className="eyebrow">How SnowMotion uses blue</span>
                <span className="font-mono text-[11px] font-semibold text-ink-soft">v0.2.0</span>
              </div>

              <ul className="mt-4 divide-y divide-hair">
                {INTEGRATION_ROWS.map((row) => (
                  <li key={row.layer} className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-ink">{row.layer}</div>
                      <div className="text-xs leading-relaxed text-ink-soft">{row.detail}</div>
                    </div>
                    <a
                      href={row.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 self-start rounded-md border border-ink bg-surface px-2 py-1 font-mono text-[11px] font-semibold text-blue transition-colors hover:bg-blue hover:text-white sm:self-center"
                    >
                      {row.file}
                      <ExternalLinkIcon size={11} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-xl border-2 border-ink bg-surface px-4 py-3 font-mono text-[11px] text-ink-soft">
              <span className="font-bold text-ink">Shared Soroban WASM:</span>{' '}
              <span className="break-all text-blue">
                {PASSKEY_WASM_HASH.slice(0, 14)}…{PASSKEY_WASM_HASH.slice(-10)}
              </span>{' '}
              (secp256r1 passkey smart account)
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
