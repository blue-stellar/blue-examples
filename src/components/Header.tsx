'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BlueConnectButton } from '@blue-stellar/ui';
import { BlueLogo } from './BlueLogo';
import { GithubIcon } from './Icons';

const NAV = [
  { href: '/docs', label: 'Docs', short: 'Docs' },
  { href: '/playground', label: 'Button studio', short: 'Studio' },
];

export const HEADER_CONNECT_THEME = {
  accentColor: '#0052FF',
  borderColor: '#0B0D12',
  borderWidth: '2px',
  borderRadius: '10px',
  boxShadow: '3px 3px 0 0 #0B0D12',
  fontWeight: 700,
  letterSpacing: '0',
  textTransform: 'none' as const,
};

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-paper">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-3" aria-label="blue home">
          <BlueLogo size={24} shadowOffset={3} animated />
          <span className="font-display text-[26px] font-extrabold leading-none tracking-[-0.04em]">blue</span>
          <span className="hidden rounded-full border-2 border-ink bg-marker px-2 py-0.5 font-mono text-[10px] font-bold leading-none sm:inline-block">
            v0.2
          </span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <nav aria-label="Main" className="flex items-center gap-1">
            {NAV.map(({ href, label, short }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-lg px-2.5 py-1.5 text-sm font-semibold transition-colors sm:px-3 ${
                    active ? 'bg-ink text-paper' : 'text-ink-soft hover:bg-paper-deep hover:text-ink'
                  }`}
                >
                  <span className="sm:hidden">{short}</span>
                  <span className="hidden sm:inline">{label}</span>
                </Link>
              );
            })}
            <a
              href="https://github.com/blue-stellar"
              target="_blank"
              rel="noreferrer"
              aria-label="blue on GitHub"
              className="hidden rounded-lg p-2 text-ink-soft transition-colors hover:bg-paper-deep hover:text-ink sm:inline-flex"
            >
              <GithubIcon size={18} />
            </a>
          </nav>

          <div className="ml-1 sm:ml-2">
            <BlueConnectButton label="Connect" theme={HEADER_CONNECT_THEME} />
          </div>
        </div>
      </div>
    </header>
  );
}
