'use client';

import React, { useState } from 'react';
import { BlueConnectButton } from '@blue-stellar/ui';

export function ConnectPlayground() {
  const [accentColor, setAccentColor] = useState('#2457ff');
  const [radius, setRadius] = useState(2);
  const [label, setLabel] = useState('Connect wallet');
  const [modalTitle, setModalTitle] = useState('Connect to Stellar');

  const theme = {
    accentColor,
    accentColorForeground: '#ffffff',
    backgroundColor: '#ffffff',
    color: '#171717',
    mutedColor: '#55534e',
    borderColor: '#171717',
    borderRadius: radius,
    fontFamily: 'Arial, Helvetica, sans-serif',
  };

  return (
    <section className="neo-panel mt-8 grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr]" aria-labelledby="playground-title">
      <div>
        <p className="neo-kicker text-blue-700 mb-3">Interactive configuration</p>
        <h2 id="playground-title" className="text-2xl sm:text-3xl font-black tracking-tight text-black">
          Make the connect flow yours.
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-stone-700">
          Tune the button and modal together, then copy the same theme into your app.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="block text-xs font-bold text-black">
            Button label
            <input className="mt-2 w-full px-3 py-2" value={label} onChange={(event) => setLabel(event.target.value)} maxLength={32} />
          </label>
          <label className="block text-xs font-bold text-black">
            Modal title
            <input className="mt-2 w-full px-3 py-2" value={modalTitle} onChange={(event) => setModalTitle(event.target.value)} maxLength={48} />
          </label>
          <label className="flex items-center gap-3 text-xs font-bold text-black">
            <input
              aria-label="Accent color"
              className="h-10 w-14 cursor-pointer p-1"
              type="color"
              value={accentColor}
              onChange={(event) => setAccentColor(event.target.value)}
            />
            Accent color
          </label>
          <label className="block text-xs font-bold text-black">
            Corner radius: {radius}px
            <input
              className="mt-2 w-full accent-blue-600"
              type="range"
              min="0"
              max="24"
              value={radius}
              onChange={(event) => setRadius(Number(event.target.value))}
            />
          </label>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-6 border-2 border-black bg-[#fff9db] p-5 shadow-[4px_4px_0_#171717]">
        <div>
          <p className="neo-kicker mb-3">Live preview</p>
          <BlueConnectButton label={label || 'Connect wallet'} modalTitle={modalTitle || 'Connect to Stellar'} theme={theme} />
        </div>
        <pre className="overflow-x-auto border-2 border-black bg-white p-4 text-[11px] leading-relaxed text-stone-800"><code>{`<BlueConnectButton
  label="${label || 'Connect wallet'}"
  modalTitle="${modalTitle || 'Connect to Stellar'}"
  theme={{ accentColor: "${accentColor}", borderRadius: ${radius} }}
/>`}</code></pre>
      </div>
    </section>
  );
}
