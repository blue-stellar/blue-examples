'use client';

import React from 'react';
import { BlueConnectButton } from '@blue-stellar/ui';
import { BlueLogo } from './BlueLogo';

export function Header() {
  return (
    <header className="border-b-2 border-black bg-slate-950/95 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <BlueLogo size={26} shadowOffset={2.5} animated />
          <div className="flex items-center gap-2">
            <span className="font-black text-2xl tracking-tighter text-white lowercase">blue</span>
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 bg-[#0052FF] text-white border-2 border-black rounded-full shadow-[2px_2px_0px_#000] font-bold tracking-wider">
              testnet
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href="https://github.com/blue-stellar"
            target="_blank"
            rel="noreferrer"
            className="text-xs text-slate-300 hover:text-white transition hidden sm:inline-flex items-center gap-1 font-mono font-bold uppercase tracking-wider"
          >
            [ github ]
          </a>
          <BlueConnectButton
            label="connect"
            theme={{
              accentColor: '#0052FF',
              borderColor: '#000000',
              borderWidth: '2px',
              borderRadius: '10px',
              boxShadow: '3px 3px 0px #000000',
              fontWeight: 800,
              textTransform: 'lowercase',
            }}
          />
        </div>
      </div>
    </header>
  );
}
