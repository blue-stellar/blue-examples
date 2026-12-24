'use client';

import React, { useState } from 'react';
import { useAccount, useBalance, useDisconnect } from '@blue-stellar/react';
import { KeyIcon, WalletIcon, CopyIcon, CheckIcon, ExternalLinkIcon } from './Icons';

const USDC_ISSUER = 'GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5';

function BalanceTile({
  label,
  symbol,
  value,
  loading,
  error,
}: {
  label: string;
  symbol: string;
  value?: string;
  loading: boolean;
  error: boolean;
}) {
  return (
    <div className="rounded-xl border-2 border-ink bg-paper p-5">
      <div className="flex items-center justify-between">
        <span className="eyebrow">{label}</span>
        <span className="rounded-md border-2 border-ink bg-surface px-1.5 py-0.5 font-mono text-[11px] font-bold">{symbol}</span>
      </div>
      <div className="mt-4 font-display text-4xl font-extrabold tracking-[-0.03em] tabular-nums">
        {loading ? (
          <span className="inline-block h-9 w-32 animate-pulse rounded-md bg-paper-deep" aria-label="Loading balance" />
        ) : error ? (
          <span className="text-base font-semibold text-stop">Couldn’t load balance</span>
        ) : (
          value ?? '0.00'
        )}
      </div>
    </div>
  );
}

/** Connected account card. Renders nothing while disconnected. */
export function AccountOverview() {
  const { address, isConnected, connector } = useAccount();
  const { disconnect } = useDisconnect();
  const [copied, setCopied] = useState(false);

  const xlm = useBalance({ assetCode: 'XLM', watch: true });
  const usdc = useBalance({ assetCode: 'USDC', assetIssuer: USDC_ISSUER, watch: true });

  if (!isConnected || !address) return null;

  const isPasskey = connector?.type === 'passkey';
  const explorerUrl = address.startsWith('C')
    ? `https://stellar.expert/explorer/testnet/contract/${address}`
    : `https://stellar.expert/explorer/testnet/account/${address}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard can be blocked.
    }
  };

  return (
    <section aria-labelledby="account-heading" className="card p-6 sm:p-8">
      <div className="flex flex-col gap-5 border-b-2 border-dashed border-hair pb-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 id="account-heading" className="eyebrow">
              Connected account
            </h2>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border-2 border-ink px-2.5 py-0.5 text-xs font-bold ${
                isPasskey ? 'bg-blue text-white' : 'bg-marker text-ink'
              }`}
            >
              {isPasskey ? <KeyIcon size={12} /> : <WalletIcon size={12} />}
              {isPasskey ? 'Passkey account' : connector?.name || 'Wallet'}
            </span>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <code className="min-w-0 truncate rounded-lg border-2 border-ink bg-paper px-3 py-2 font-mono text-sm" title={address}>
              {address}
            </code>
            <button type="button" onClick={copy} className="btn btn-secondary shrink-0 px-3 py-2 text-xs">
              {copied ? <CheckIcon size={13} className="text-go" /> : <CopyIcon size={13} />}
              {copied ? 'Copied' : 'Copy'}
            </button>
            <a
              href={explorerUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary shrink-0 px-3 py-2 text-xs"
            >
              Stellar Expert <ExternalLinkIcon size={12} />
            </a>
          </div>
        </div>
        <button
          type="button"
          onClick={() => disconnect()}
          className="btn shrink-0 self-start bg-stop-tint px-4 py-2 text-xs text-stop hover:bg-[#fbd0d6]"
        >
          Disconnect
        </button>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <BalanceTile label="Stellar lumens" symbol="XLM" value={xlm.data?.formatted} loading={xlm.isLoading} error={xlm.isError} />
        <BalanceTile label="USD Coin" symbol="USDC" value={usdc.data?.formatted} loading={usdc.isLoading} error={usdc.isError} />
      </div>
    </section>
  );
}
