import React from 'react';
import { KeyIcon, ZapIcon, RefreshCwIcon, RadioIcon, PaletteIcon, LayersIcon } from './Icons';

const FEATURES = [
  {
    icon: KeyIcon,
    title: 'Passkey smart accounts',
    pkg: 'passkey',
    description:
      'Face ID or Touch ID instead of seed phrases. Each user gets a Soroban account that verifies secp256r1 WebAuthn signatures on-chain, bound to the exact action being approved.',
  },
  {
    icon: ZapIcon,
    title: 'Gasless by fee bump',
    pkg: 'core',
    description:
      "Your relayer wraps the user's transaction in a fee-bump envelope and pays the fee. Stellar supports this natively, so no paymaster contract is needed.",
  },
  {
    icon: RefreshCwIcon,
    title: 'Trustlines handled',
    pkg: 'core',
    description:
      'Before signing, Blue checks the trustline and the XLM reserve, prepends changeTrust to classic payments, and reports the exact deficit when funds are short.',
  },
  {
    icon: RadioIcon,
    title: 'Reactive ledger state',
    pkg: 'react',
    description:
      'TanStack Query hooks for accounts and balances (passkey accounts included) that refresh when your transaction confirms.',
  },
  {
    icon: PaletteIcon,
    title: 'Drop-in, themeable UI',
    pkg: 'ui',
    description:
      'A connect button and modal that put passkeys first and fall back to Freighter, xBull and friends. Styled with CSS variables or a theme object.',
  },
  {
    icon: LayersIcon,
    title: 'Four modular packages',
    pkg: 'npm',
    description:
      'Independent MIT-licensed repos with their own versions, CI and tests. Use core on its own, or add React, UI and passkeys as you need them.',
  },
];

export function FeatureCards() {
  return (
    <div className="grid gap-[2px] overflow-hidden rounded-2xl border-2 border-ink bg-ink shadow-hard sm:grid-cols-2 lg:grid-cols-3">
      {FEATURES.map(({ icon: Icon, title, pkg, description }, i) => (
        <article key={title} className="group flex flex-col bg-surface p-6 transition-colors hover:bg-paper sm:p-7">
          <div className="mb-8 flex items-start justify-between">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg border-2 border-ink bg-blue text-white shadow-hard-sm transition-transform group-hover:-rotate-6">
              <Icon size={20} />
            </span>
            <span className="font-mono text-xs font-semibold text-ink-faint">{String(i + 1).padStart(2, '0')}</span>
          </div>
          <h3 className="font-display text-xl font-bold tracking-[-0.02em]">{title}</h3>
          <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-soft">{description}</p>
          <span className="mt-6 self-start rounded-md border border-hair bg-paper px-2 py-1 font-mono text-[11px] text-ink-soft">
            @blue-stellar/{pkg === 'npm' ? '*' : pkg}
          </span>
        </article>
      ))}
    </div>
  );
}
