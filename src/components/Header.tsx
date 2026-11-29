'use client';

import React from 'react';
import { BlueConnectButton } from '@blue-stellar/ui';

export function Header() {
  return (
    <header className="neo-header sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="neo-header-mark">B</div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg text-white tracking-tight">Project Blue</span>
              <span className="neo-kicker text-[10px] px-2 py-1 bg-white text-blue-700 border-2 border-black font-bold">
                TESTNET
              </span>
            </div>
            <p className="text-xs text-stone-600 hidden sm:block">Stellar & Soroban SDK</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/blue-stellar"
            target="_blank"
            rel="noreferrer"
            className="text-xs text-stone-700 hover:text-blue-700 transition hidden md:inline-flex items-center gap-1 font-bold underline underline-offset-4"
          >
            GitHub
          </a>
          <BlueConnectButton label="Connect Stellar" />
        </div>
      </div>
    </header>
  );
}
