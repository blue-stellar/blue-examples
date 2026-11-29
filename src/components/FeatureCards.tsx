'use client';

import React from 'react';
import {
  KeyIcon,
  ZapIcon,
  RefreshCwIcon,
  RadioIcon,
  PaletteIcon,
  LayersIcon,
} from './Icons';

const FEATURES = [
  {
    icon: KeyIcon,
    title: 'Native WebAuthn Passkeys',
    package: '@blue-stellar/passkey',
    description:
      'Biometric onboarding via TouchID/FaceID. Verifies secp256r1 ECDSA signatures in Soroban smart contracts with zero seed phrases.',
  },
  {
    icon: ZapIcon,
    title: 'Zero-Gas Fee Sponsorship',
    package: '@blue-stellar/core',
    description:
      'Protocol-level FeeBump transaction wrapping. dApps sponsor network fees seamlessly via relayer endpoints or custom signing delegates.',
  },
  {
    icon: RefreshCwIcon,
    title: 'Pre-Flight Trustline Check',
    package: '@blue-stellar/core',
    description:
      'Automates reserve deficit calculation and prepends changeTrust operations automatically so payments never fail from missing trustlines.',
  },
  {
    icon: RadioIcon,
    title: 'Reactive Soroban State',
    package: '@blue-stellar/react',
    description:
      'Powered by TanStack Query. Real-time balance polling, automatic cache invalidation upon ledger finality, and SSR-safe account management.',
  },
  {
    icon: PaletteIcon,
    title: 'Two-Tier Accessible UI',
    package: '@blue-stellar/ui',
    description:
      'Drop-in ConnectButton, ConnectModal with prioritized Passkey CTA & collapsible wallet extensions, plus interactive TxPreviewModal.',
  },
  {
    icon: LayersIcon,
    title: 'Modular Multi-Repo Design',
    package: '5 Standalone Repos',
    description:
      'Zero bloated monolithic roots. Clean single-responsibility packages designed to integrate independently into any Stellar architecture.',
  },
];

export function FeatureCards() {
  return (
    <div className="mt-14">
      <div className="max-w-2xl mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0052FF]/10 border border-[#0052FF]/30 text-[#0052FF] font-mono text-xs font-bold uppercase tracking-wider mb-3">
          [ toolkit primitives ]
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight uppercase">
          Building Blocks for Stellar &amp; Soroban
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
          Everything developers need to build consumer-grade Web3 apps with the simplicity of Web2.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {FEATURES.map((f, i) => {
          const IconComponent = f.icon;
          return (
            <div
              key={i}
              className="rounded-2xl border-2 border-black bg-slate-900/90 p-5 sm:p-6 shadow-[5px_5px_0px_#000000] hover:-translate-x-0.5 hover:-translate-y-0.5 transition group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-10 h-10 rounded-xl bg-slate-950 border-2 border-black flex items-center justify-center text-[#0052FF] group-hover:text-blue-400 transition shadow-[2px_2px_0px_#000]">
                    <IconComponent size={20} strokeWidth={2.2} />
                  </span>
                  <span className="text-[10px] font-mono text-white bg-[#0052FF] px-2.5 py-1 rounded-md border-2 border-black font-bold shadow-[2px_2px_0px_#000]">
                    {f.package}
                  </span>
                </div>
                <h3 className="font-black text-white text-base mb-2 group-hover:text-blue-400 transition tracking-tight">
                  {f.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                  {f.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
