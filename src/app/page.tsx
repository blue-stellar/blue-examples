'use client';

import React from 'react';
import { Header } from '../components/Header';
import { AccountOverview } from '../components/AccountOverview';
import { TransferDemo } from '../components/TransferDemo';
import { FeatureCards } from '../components/FeatureCards';
import { ConnectPlayground } from '../components/ConnectPlayground';
import { useAccount } from '@blue-stellar/react';
import { BlueConnectButton } from '@blue-stellar/ui';

export default function Home() {
  const { isConnected } = useAccount();

  return (
    <div className="neo-page min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Hero Section */}
        <div className="max-w-3xl mb-12">
          <div className="neo-kicker inline-flex items-center gap-2 px-3 py-2 bg-white border-2 border-black mb-5 shadow-[3px_3px_0_#171717]">
            <span className="w-2 h-2 bg-[#ffd83d] border border-black" />
            Project Blue / Stellar Developer Experience
          </div>
          <h1 className="text-4xl sm:text-6xl font-black tracking-[-0.06em] leading-[0.98] text-black mb-5">
            Build on Stellar.<br />
            <span className="text-blue-600">
              Skip the friction.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-stone-700 max-w-2xl mb-7 leading-relaxed">
            Passkeys, sponsored fees, automatic trustlines, and reactive Soroban state in composable TypeScript packages.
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

        <ConnectPlayground />

        {/* Feature Highlights Grid */}
        <FeatureCards />
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-black bg-[#f5f3ed] py-8 text-center text-xs text-stone-700">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>Project Blue / Open Source Stellar & Soroban SDK</p>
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
