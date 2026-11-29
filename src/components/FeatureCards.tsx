'use client';

import React from 'react';

const FEATURES = [
  {
    icon: 'PASSKEY',
    title: 'Native WebAuthn Passkeys',
    package: '@blue-stellar/passkey',
    description:
      'Biometric onboarding via TouchID/FaceID. Verifies secp256r1 ECDSA signatures in Soroban smart contracts with zero seed phrases.',
  },
  {
    icon: 'FEE',
    title: 'Zero-Gas Fee Sponsorship',
    package: '@blue-stellar/core',
    description:
      'Protocol-level FeeBump transaction wrapping. dApps sponsor network fees seamlessly via relayer endpoints or custom signing delegates.',
  },
  {
    icon: 'AUTO',
    title: 'Pre-Flight Trustline Check',
    package: '@blue-stellar/core',
    description:
      'Automates reserve deficit calculation and prepends changeTrust operations automatically so payments never fail from missing trustlines.',
  },
  {
    icon: 'LIVE',
    title: 'Reactive Soroban State',
    package: '@blue-stellar/react',
    description:
      'Powered by TanStack Query. Real-time balance polling, automatic cache invalidation upon ledger finality, and SSR-safe account management.',
  },
  {
    icon: 'UI',
    title: 'Two-Tier Accessible UI',
    package: '@blue-stellar/ui',
    description:
      'Drop-in ConnectButton, ConnectModal with prioritized Passkey CTA & collapsible wallet extensions, plus interactive TxPreviewModal.',
  },
  {
    icon: 'MOD',
    title: 'Modular Multi-Repo Design',
    package: '5 Isolated Repositories',
    description:
      'Zero bloated monolithic roots. Clean single-responsibility packages designed to integrate independently into any Stellar architecture.',
  },
];

export function FeatureCards() {
  return (
    <div className="mt-12">
      <div className="max-w-2xl mb-8">
        <p className="neo-kicker text-blue-700 mb-3">What ships in the toolkit</p>
        <h2 className="text-2xl sm:text-3xl font-black text-black tracking-tight">
          The building blocks for Stellar apps.
        </h2>
        <p className="text-sm text-slate-400 mt-2">
          Everything developers need to build consumer-grade Web3 apps with the simplicity of Web2.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {FEATURES.map((f, i) => (
          <div
            key={i}
            className="neo-panel p-5 hover:-translate-y-1 transition group"
          >
            <div className="flex items-center justify-between mb-3">
              <span className={`neo-kicker px-2 py-2 border-2 border-black text-black ${i === 1 || i === 4 ? 'bg-[#ffd83d]' : 'bg-[#dce4ff]'}`}>
                {f.icon}
              </span>
              <span className="text-[10px] font-mono text-blue-800 bg-[#dce4ff] px-2 py-1 border border-black font-bold">
                {f.package}
              </span>
            </div>
            <h3 className="font-bold text-black text-sm mb-2 group-hover:text-blue-700 transition">
              {f.title}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">{f.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
