'use client';

import React from 'react';

const FEATURES = [
  {
    icon: '🔑',
    title: 'Native WebAuthn Passkeys',
    package: '@blue-stellar/passkey',
    description:
      'Biometric onboarding via TouchID/FaceID. Verifies secp256r1 ECDSA signatures in Soroban smart contracts with zero seed phrases.',
  },
  {
    icon: '⚡',
    title: 'Zero-Gas Fee Sponsorship',
    package: '@blue-stellar/core',
    description:
      'Protocol-level FeeBump transaction wrapping. dApps sponsor network fees seamlessly via relayer endpoints or custom signing delegates.',
  },
  {
    icon: '🔄',
    title: 'Pre-Flight Trustline Check',
    package: '@blue-stellar/core',
    description:
      'Automates reserve deficit calculation and prepends changeTrust operations automatically so payments never fail from missing trustlines.',
  },
  {
    icon: '📡',
    title: 'Reactive Soroban State',
    package: '@blue-stellar/react',
    description:
      'Powered by TanStack Query. Real-time balance polling, automatic cache invalidation upon ledger finality, and SSR-safe account management.',
  },
  {
    icon: '🎨',
    title: 'Two-Tier Accessible UI',
    package: '@blue-stellar/ui',
    description:
      'Drop-in ConnectButton, ConnectModal with prioritized Passkey CTA & collapsible wallet extensions, plus interactive TxPreviewModal.',
  },
  {
    icon: '🧱',
    title: 'Modular Multi-Repo Design',
    package: '5 Isolated Repositories',
    description:
      'Zero bloated monolithic roots. Clean single-responsibility packages designed to integrate independently into any Stellar architecture.',
  },
];

export function FeatureCards() {
  return (
    <div className="mt-12">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Architected for the Future of Stellar
        </h2>
        <p className="text-sm text-slate-400 mt-2">
          Everything developers need to build consumer-grade Web3 apps with the simplicity of Web2.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {FEATURES.map((f, i) => (
          <div
            key={i}
            className="rounded-2xl border border-slate-800/80 bg-slate-900/40 p-5 hover:border-slate-700 transition hover:bg-slate-900/60 group"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-2xl p-2 rounded-xl bg-slate-800/60 border border-slate-700/50">
                {f.icon}
              </span>
              <span className="text-[11px] font-mono text-blue-400/90 bg-blue-500/10 px-2 py-0.5 rounded-full border border-blue-500/20 font-medium">
                {f.package}
              </span>
            </div>
            <h3 className="font-semibold text-slate-100 text-sm mb-1 group-hover:text-blue-400 transition">
              {f.title}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">{f.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
