'use client';

import React, { useState } from 'react';
import { useAccount, useBalance, useDisconnect } from '@blue-stellar/react';

export function AccountOverview() {
  const { address, isConnected, connector } = useAccount();
  const { disconnect } = useDisconnect();
  const [copied, setCopied] = useState(false);

  // Watch native XLM balance
  const { data: xlmBalance, isLoading: isXlmLoading, refetch: refetchXlm } = useBalance({
    assetCode: 'XLM',
    watch: true,
  });

  // Watch testnet USDC balance
  const { data: usdcBalance, isLoading: isUsdcLoading, refetch: refetchUsdc } = useBalance({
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
      <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-8 text-center backdrop-blur-sm">
        <div className="w-16 h-16 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 mx-auto flex items-center justify-center mb-4">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">Connect Your Stellar Wallet</h3>
        <p className="text-sm text-slate-400 max-w-md mx-auto mb-6">
          Experience frictionless WebAuthn passkey onboarding with zero seed phrases, or connect your existing Stellar browser extension.
        </p>
      </div>
    );
  }

  const isPasskey = connector?.type === 'passkey';

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 backdrop-blur-sm shadow-xl">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Active Account
            </span>
            {isPasskey ? (
              <span className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-400 border border-blue-500/30 font-medium">
                <span>🔑</span> Passkey Smart Account
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-medium">
                <span>👛</span> {connector?.name || 'Extension Wallet'}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <code className="text-sm sm:text-base font-mono text-slate-200 bg-slate-950/60 px-3 py-1 rounded-lg border border-slate-800 select-all">
              {address.slice(0, 8)}...{address.slice(-8)}
            </code>
            <button
              onClick={copyToClipboard}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition text-xs font-medium"
              title="Copy Address"
            >
              {copied ? '✓ Copied' : 'Copy'}
            </button>
          </div>
        </div>

        <button
          onClick={() => disconnect()}
          className="text-xs px-3 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition font-medium self-end sm:self-auto"
        >
          Disconnect
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
        <div className="p-4 rounded-xl bg-slate-950/40 border border-slate-800/80">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium text-slate-400">Native Stellar Balance</span>
            <span className="text-xs text-blue-400 font-semibold">XLM</span>
          </div>
          <div className="text-2xl font-bold text-white tracking-tight">
            {isXlmLoading ? (
              <span className="text-slate-500 text-base">Loading...</span>
            ) : (
              `${xlmBalance?.formatted || '0.00'} XLM`
            )}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-950/40 border border-slate-800/80">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium text-slate-400">Circle USD Coin</span>
            <span className="text-xs text-emerald-400 font-semibold">USDC</span>
          </div>
          <div className="text-2xl font-bold text-white tracking-tight">
            {isUsdcLoading ? (
              <span className="text-slate-500 text-base">Loading...</span>
            ) : (
              `$${usdcBalance?.formatted || '0.00'} USDC`
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
