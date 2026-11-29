'use client';

import React from 'react';
import Link from 'next/link';
import { Header } from '../components/Header';
import { AccountOverview } from '../components/AccountOverview';
import { TransferDemo } from '../components/TransferDemo';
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

          <div className="flex flex-wrap items-center gap-4">
            {!isConnected && (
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
            )}
            <Link
              href="/docs"
              className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-mono font-bold uppercase text-xs sm:text-sm border-2 border-black shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition inline-flex items-center gap-1.5"
            >
              <span>READ DOCS</span>
              <span>→</span>
            </Link>
            <Link
              href="/playground"
              className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white font-mono font-bold uppercase text-xs sm:text-sm border-2 border-black shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition inline-flex items-center gap-1.5"
            >
              <span>BUTTON STUDIO</span>
              <span>↗</span>
            </Link>
          </div>
        </div>

        {/* Interactive Account & Transfer Playground */}
        <AccountOverview />
        <TransferDemo />

        {/* Streamlined Button Studio Showcase Card */}
        <div className="rounded-2xl border-2 border-black bg-slate-900/90 p-6 sm:p-8 shadow-[6px_6px_0px_#000000] mt-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b-2 border-black/40">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0052FF]/10 border border-[#0052FF]/30 text-[#0052FF] font-mono text-xs font-bold uppercase tracking-wider mb-2">
                [ themeable ui ]
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
                Two-Tier Connect Modal &amp; Button Studio
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
                Prioritizes biometric WebAuthn passkeys with seamless fallback to installed browser extensions. Full customization over borders, shadows, and colors.
              </p>
            </div>
            <Link
              href="/playground"
              className="px-5 py-3 rounded-xl bg-[#0052FF] hover:bg-[#0045d8] text-white font-mono font-black uppercase text-xs sm:text-sm border-2 border-black shadow-[4px_4px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0px_#000] transition shrink-0 inline-flex items-center justify-center gap-2"
            >
              <span>OPEN BUTTON STUDIO</span>
              <span>→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6">
            <div className="p-4 rounded-xl bg-slate-950/80 border-2 border-black shadow-[3px_3px_0px_#000] flex flex-col justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Preset 01 /// Neo-Brutalist
                </span>
                <p className="text-xs text-slate-300">Hard drop shadow with bold border stroke.</p>
              </div>
              <div>
                <BlueConnectButton
                  label="CONNECT"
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
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/80 border-2 border-black shadow-[3px_3px_0px_#000] flex flex-col justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Preset 02 /// Cyber-Neon
                </span>
                <p className="text-xs text-slate-300">High-voltage cyan with black contrast.</p>
              </div>
              <div>
                <BlueConnectButton
                  label="CONNECT"
                  theme={{
                    accentColor: '#00F0FF',
                    color: '#000000',
                    borderColor: '#000000',
                    borderWidth: '2px',
                    borderRadius: '8px',
                    boxShadow: '3px 3px 0px #000000',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                  }}
                />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/80 border-2 border-black shadow-[3px_3px_0px_#000] flex flex-col justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Preset 03 /// Modern Pill
                </span>
                <p className="text-xs text-slate-300">Rounded pill container with clean border.</p>
              </div>
              <div>
                <BlueConnectButton
                  label="CONNECT"
                  theme={{
                    accentColor: '#0052FF',
                    borderColor: 'rgba(255,255,255,0.2)',
                    borderWidth: '1px',
                    borderRadius: '9999px',
                    boxShadow: 'none',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Feature Highlights Grid */}
        <FeatureCards />
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-black bg-slate-900/90 py-8 text-xs text-slate-400 font-mono">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <BlueLogo size={16} shadowOffset={2} />
            <span className="font-black text-white lowercase text-sm">blue</span>
            <span className="text-slate-600">—</span>
            <span>open source stellar &amp; soroban sdk</span>
          </div>
          <div className="flex items-center gap-5 uppercase text-[11px] font-bold">
            <Link href="/docs" className="hover:text-white transition">
              [ docs ]
            </Link>
            <Link href="/playground" className="hover:text-white transition">
              [ playground ]
            </Link>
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
