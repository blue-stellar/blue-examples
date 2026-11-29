'use client';

import React from 'react';
import Link from 'next/link';
import { BlueConnectButton } from '@blue-stellar/ui';
import { BlueLogo } from './BlueLogo';

export function Header() {
  return (
    <header className="border-b-2 border-black bg-slate-950/95 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 shrink-0 hover:opacity-90 transition">
          <BlueLogo size={26} shadowOffset={2.5} animated />
          <span className="font-black text-2xl tracking-tighter text-white lowercase">blue</span>
        </Link>

        <div className="flex items-center gap-3 sm:gap-5">
          <nav className="flex items-center gap-2 sm:gap-4 font-mono font-bold text-xs uppercase tracking-wider">
            <Link
              href="/docs"
              className="text-slate-300 hover:text-white px-2 py-1 rounded transition hover:bg-slate-900"
            >
              [ docs ]
            </Link>
            <Link
              href="/playground"
              className="text-slate-300 hover:text-white px-2 py-1 rounded transition hover:bg-slate-900"
            >
              [ playground ]
            </Link>
            <a
              href="https://github.com/blue-stellar"
              target="_blank"
              rel="noreferrer"
              className="text-slate-300 hover:text-white px-2 py-1 rounded transition hover:bg-slate-900 hidden sm:inline-block"
            >
              [ github ]
            </a>
          </nav>

          <BlueConnectButton
            label="CONNECT"
            theme={{
              accentColor: '#0052FF',
              borderColor: '#000000',
              borderWidth: '2px',
              borderRadius: '10px',
              boxShadow: '3px 3px 0px #000000',
              fontWeight: 800,
              textTransform: 'uppercase',
            }}
          />
        </div>
      </div>
    </header>
  );
}
