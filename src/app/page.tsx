'use client';

import React from 'react';
import { Header } from '../components/Header';
import { AccountOverview } from '../components/AccountOverview';
import { TransferDemo } from '../components/TransferDemo';
import { ButtonCustomizer } from '../components/ButtonCustomizer';
import { FeatureCards } from '../components/FeatureCards';
import { useAccount } from '@blue-stellar/react';
import { BlueConnectButton } from '@blue-stellar/ui';
import { BlueLogo } from '../components/BlueLogo';

export default function Home() {
  const { isConnected } = useAccount();

  return (
    <div className="neo-page min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Neo-Brutalist Hero Section */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-black text-white border-2 border-black font-mono text-xs font-bold uppercase shadow-[3px_3px_0px_#0052FF] mb-6">
            <BlueLogo size={12} shadowOffset={1.5} />
            <span>blue /// stellar + soroban sdk</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black tracking-[-0.05em] leading-[0.95] text-white mb-5 uppercase">
            just connect. <br />
            <span className="text-[#0052FF] underline decoration-4 decoration-black underline-offset-8">
              blue
            </span>{' '}
            handles the rest.
          </h1>

          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mb-8 leading-relaxed font-sans">
            Biometric WebAuthn passkeys, zero-gas fee sponsorships, automated trustlines, and reactive
            Soroban state — packaged into composable TypeScript primitives.
          </p>

          {!isConnected && (
            <div className="flex items-center gap-4">
              <BlueConnectButton
                label="CONNECT WITH PASSKEY"
                theme={{
                  accentColor: '#0052FF',
                  borderColor: '#000000',
                  borderWidth: '3px',
                  borderRadius: '0px',
                  boxShadow: '4px 4px 0px #000000',
                  fontWeight: 900,
                  textTransform: 'uppercase',
                }}
              />
              <span className="text-xs font-mono text-slate-500 uppercase tracking-wider hidden sm:inline-block">
                [ zero seed phrases required ]
              </span>
            </div>
          )}
        </div>

        {/* Interactive Account & Transfer Playground */}
        <AccountOverview />
        <TransferDemo />

        {/* Live Preview Button Studio */}
        <ButtonCustomizer />

        {/* Feature Highlights Grid */}
        <FeatureCards />
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-black bg-slate-900/90 py-8 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-mono">
            <BlueLogo size={16} shadowOffset={2} />
            <span className="font-black text-white lowercase text-sm">blue</span>
            <span className="text-slate-600">—</span>
            <span>open source stellar & soroban sdk</span>
          </div>
          <div className="flex items-center gap-6 font-mono font-bold uppercase text-[11px]">
            <a
              href="https://stellar.org"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              [ stellar network ]
            </a>
            <a
              href="https://github.com/blue-stellar"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              [ github org ]
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
