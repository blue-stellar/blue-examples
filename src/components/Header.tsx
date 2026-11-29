'use client';

import React from 'react';
import { BlueConnectButton } from '@blue-stellar/ui';

export function Header() {
  return (
    <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <span className="text-white font-bold text-lg">B</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg text-white tracking-tight">Project Blue</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-medium">
                Testnet
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">Next-Gen Stellar & Soroban SDK</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/blue-stellar"
            target="_blank"
            rel="noreferrer"
            className="text-xs text-slate-400 hover:text-slate-200 transition hidden md:inline-flex items-center gap-1 font-medium"
          >
            GitHub
          </a>
          <BlueConnectButton label="Connect Stellar" />
        </div>
      </div>
    </header>
  );
}
