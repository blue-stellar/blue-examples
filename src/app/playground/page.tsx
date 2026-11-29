'use client';

import React from 'react';
import Link from 'next/link';
import { Header } from '../../components/Header';
import { ButtonCustomizer } from '../../components/ButtonCustomizer';
import { BlueLogo } from '../../components/BlueLogo';

export default function PlaygroundPage() {
  return (
    <div className="neo-page min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="max-w-3xl mb-8">
          <div className="flex items-center gap-2 mb-3">
            <Link
              href="/"
              className="text-xs font-mono font-bold text-slate-400 hover:text-white transition uppercase"
            >
              ← Home
            </Link>
            <span className="text-slate-600 font-mono text-xs">/</span>
            <span className="text-xs font-mono font-bold text-[#0052FF] uppercase">Playground</span>
          </div>

          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-black text-white border-2 border-black font-mono text-xs font-bold uppercase shadow-[3px_3px_0px_#0052FF] mb-4">
            <BlueLogo size={12} shadowOffset={1.5} />
            <span>Interactive Button Studio</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-[-0.03em] text-white uppercase mb-3">
            Button Customizer &amp; Code Studio
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
            Design, theme, and preview custom connect buttons for your Stellar and Soroban dApp.
            Export complete code for React / JSX, Tailwind CSS, or native CSS custom properties.
          </p>
        </div>

        {/* Full Interactive Customizer Component */}
        <ButtonCustomizer />
      </main>

      <footer className="border-t-2 border-black bg-slate-900/90 py-8 text-xs text-slate-400 mt-16">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono">
          <div className="flex items-center gap-2">
            <BlueLogo size={16} shadowOffset={2} />
            <span className="font-black text-white lowercase text-sm">blue</span>
            <span className="text-slate-600">—</span>
            <span>interactive button playground</span>
          </div>
          <div className="flex items-center gap-5 uppercase text-[11px] font-bold">
            <Link href="/" className="hover:text-white transition">
              [ home ]
            </Link>
            <Link href="/docs" className="hover:text-white transition">
              [ docs ]
            </Link>
            <a
              href="https://github.com/blue-stellar"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              [ github ]
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
