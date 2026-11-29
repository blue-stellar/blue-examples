'use client';

import React, { useState } from 'react';
import { useAccount, useBalance, useDisconnect } from '@blue-stellar/react';
import { KeyIcon, WalletIcon, CopyIcon, CheckIcon } from './Icons';

export function AccountOverview() {
  const { address, isConnected, connector } = useAccount();
  const { disconnect } = useDisconnect();
  const [copied, setCopied] = useState(false);

  // Watch native XLM balance
  const { data: xlmBalance, isLoading: isXlmLoading } = useBalance({
    assetCode: 'XLM',
    watch: true,
  });

  // Watch testnet USDC balance
  const { data: usdcBalance, isLoading: isUsdcLoading } = useBalance({
    assetCode: 'USDC',
    assetIssuer: 'GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5',
    watch: true,
  });

  const copyToClipboard = () => {
    if (!address) return;
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isConnected || !address) {
    return (
      <div className="rounded-2xl border-2 border-black bg-slate-900/80 p-6 sm:p-8 text-center shadow-[6px_6px_0px_#000000] backdrop-blur-sm">
        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#0052FF]/10 border-2 border-black text-[#0052FF] mx-auto flex items-center justify-center mb-4 shadow-[3px_3px_0px_#000000]">
          <svg className="w-7 h-7 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
        </div>
        <h3 className="text-xl font-black text-white uppercase tracking-tight mb-2">Connect Your Stellar Wallet</h3>
        <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto mb-2 leading-relaxed">
          Experience frictionless WebAuthn passkey onboarding with zero seed phrases, or connect your existing Stellar browser extension.
        </p>
      </div>
    );
  }

  const isPasskey = connector?.type === 'passkey';

  return (
    <div className="rounded-2xl border-2 border-black bg-slate-900/90 p-5 sm:p-6 shadow-[6px_6px_0px_#000000] backdrop-blur-sm">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b-2 border-black/60">
        <div className="min-w-0 w-full sm:w-auto">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
              Active Account
            </span>
            {isPasskey ? (
              <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-0.5 rounded-full bg-[#0052FF] text-white border-2 border-black font-mono font-bold shadow-[2px_2px_0px_#000]">
                <KeyIcon size={12} className="text-white" /> Passkey Account
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-0.5 rounded-full bg-emerald-600 text-white border-2 border-black font-mono font-bold shadow-[2px_2px_0px_#000]">
                <WalletIcon size={12} className="text-white" /> {connector?.name || 'Extension Wallet'}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 max-w-full">
            <code className="text-xs sm:text-sm font-mono text-white bg-slate-950 px-3 py-1.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000] truncate select-all">
              {address}
            </code>
            <button
              onClick={copyToClipboard}
              className="shrink-0 px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border-2 border-black shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition text-xs font-mono font-bold inline-flex items-center gap-1.5"
              title="Copy Address"
            >
              {copied ? (
                <>
                  <CheckIcon size={12} className="text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <CopyIcon size={12} />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        <button
          onClick={() => disconnect()}
          className="text-xs px-3.5 py-2 rounded-xl bg-red-600/20 hover:bg-red-600/30 text-red-200 border-2 border-red-500 shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition font-mono font-bold uppercase self-start sm:self-auto shrink-0"
        >
          Disconnect
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
        <div className="p-4 rounded-xl bg-slate-950/80 border-2 border-black shadow-[3px_3px_0px_#000000]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono font-bold text-slate-400 uppercase">Native Stellar Balance</span>
            <span className="text-xs text-white font-mono font-bold px-2 py-0.5 rounded-md bg-[#0052FF] border border-black">
              XLM
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            {isXlmLoading ? (
              <span className="text-slate-500 text-base font-normal">Loading...</span>
            ) : (
              `${xlmBalance?.formatted || '0.00'} XLM`
            )}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-950/80 border-2 border-black shadow-[3px_3px_0px_#000000]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono font-bold text-slate-400 uppercase">Circle USD Coin</span>
            <span className="text-xs text-black font-mono font-bold px-2 py-0.5 rounded-md bg-[#00F0FF] border border-black">
              USDC
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            {isUsdcLoading ? (
              <span className="text-slate-500 text-base font-normal">Loading...</span>
            ) : (
              `$${usdcBalance?.formatted || '0.00'} USDC`
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
