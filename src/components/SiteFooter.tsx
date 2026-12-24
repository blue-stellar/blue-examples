import React from 'react';
import Link from 'next/link';
import { BlueLogo } from './BlueLogo';

const LINKS = [
  { href: '/docs', label: 'Docs' },
  { href: '/playground', label: 'Button studio' },
  { href: '/docs#ecosystem', label: 'Ecosystem' },
  { href: 'https://github.com/QreeGames/snowmotion', label: 'SnowMotion', external: true },
  { href: 'https://github.com/blue-stellar', label: 'GitHub', external: true },
  { href: 'https://www.npmjs.com/org/blue-stellar', label: 'npm', external: true },
  { href: 'https://stellar.org', label: 'Stellar', external: true },
  { href: 'https://github.com/blue-stellar/blue-core/blob/dev/CONTRIBUTING.md', label: 'Contribute', external: true },
  { href: 'https://github.com/blue-stellar/blue-passkey/blob/dev/SECURITY.md', label: 'Security', external: true },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t-2 border-ink bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1fr_auto]">
        <div>
          <div className="flex items-center gap-3">
            <BlueLogo size={28} shadowOffset={0} />
            <span className="font-display text-4xl font-extrabold tracking-[-0.04em]">blue</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/70">
            An open-source TypeScript &amp; Soroban SDK for Stellar. MIT licensed, four published npm packages plus this
            interactive showcase — use only what you need.
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-3 self-end text-sm sm:grid-cols-3">
          {LINKS.map(({ href, label, external }) =>
            external ? (
              <a key={href} href={href} target="_blank" rel="noreferrer" className="text-paper/80 hover:text-marker">
                {label} ↗
              </a>
            ) : (
              <Link key={href} href={href} className="text-paper/80 hover:text-marker">
                {label}
              </Link>
            )
          )}
        </nav>
      </div>
      <div className="border-t border-paper/15">
        <p className="mx-auto max-w-6xl px-4 py-5 font-mono text-[11px] text-paper/50 sm:px-6">
          Built on Stellar · Soroban smart accounts · CAP-0051 secp256r1 passkeys · CAP-0015 fee bumps · MIT License
        </p>
      </div>
    </footer>
  );
}
