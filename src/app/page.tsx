'use client';

import React from 'react';
import { Header } from '../components/Header';
import { AccountOverview } from '../components/AccountOverview';
import { TransferDemo } from '../components/TransferDemo';
import { FeatureCards } from '../components/FeatureCards';
import { useAccount } from '@blue-stellar/react';
import { BlueConnectButton } from '@blue-stellar/ui';

export default function Home() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <Header />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold mb-4 shadow-inner">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            Project Blue • Stellar Developer Experience
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Web3 Onboarding on Stellar, <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
              Simplified for Everyone.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto mb-6 leading-relaxed">
            Biometric WebAuthn passkeys, zero-gas fee sponsorships, automated trustlines, and reactive
            Soroban state — packaged into standard, composable TypeScript libraries.
          </p>

          {!isConnected && (
            <div className="flex justify-center">
              <BlueConnectButton label="Get Started with Passkey" />
            </div>
          )}
        </div>

        {/* Interactive Account & Transfer Playground */}
        <AccountOverview />
        <TransferDemo />

        {/* Feature Highlights Grid */}
        <FeatureCards />
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/80 py-8 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>Project Blue — Open Source Stellar & Soroban SDK</p>
          <div className="flex items-center gap-6">
            <a
              href="https://stellar.org"
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-300 transition"
            >
              Stellar Network
            </a>
            <a
              href="https://github.com/blue-stellar"
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-300 transition"
            >
              GitHub Organization
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
