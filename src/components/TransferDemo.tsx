'use client';

import React, { useState } from 'react';
import {
  TransactionBuilder,
  Operation,
  Asset,
  Networks,
  Account,
  Keypair,
} from '@stellar/stellar-sdk';
import { useAccount, useSendTransaction, useBlue } from '@blue-stellar/react';
import { BlueTxPreviewModal } from '@blue-stellar/ui';
import { createFeeBumpTransaction } from '@blue-stellar/core';

const TESTNET_USDC_ISSUER = 'GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5';
const DEFAULT_RECIPIENT = 'GA5ZSEJYB37JRC5AVCIA5MOP4RHTM335X2KGX3IHOJAPP5RE34K4KZVN';

export function TransferDemo() {
  const { address, isConnected } = useAccount();
  const { client } = useBlue();
  const { sendTransactionAsync, isPending } = useSendTransaction();

  const [recipient, setRecipient] = useState(DEFAULT_RECIPIENT);
  const [assetType, setAssetType] = useState<'XLM' | 'USDC'>('USDC');
  const [amount, setAmount] = useState('10.0');
  const [isSponsored, setIsSponsored] = useState(true);
  const [autoTrustline, setAutoTrustline] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [preparedXdr, setPreparedXdr] = useState<string | null>(null);
  const [txResult, setTxResult] = useState<{ hash: string; ledger?: number } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isConnected || !address) {
    return null;
  }

  const handlePrepareTransaction = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setTxResult(null);

    try {
      // Fetch current sequence number or fallback to default
      let sourceAccount: Account;
      try {
        const horizon = client.getHorizon();
        if (horizon) {
          const resp = await horizon.loadAccount(address);
          sourceAccount = new Account(address, resp.sequence);
        } else {
          sourceAccount = new Account(address, '1000');
        }
      } catch {
        // Account may not be funded on testnet yet; use a placeholder sequence
        sourceAccount = new Account(address, '1000');
      }

      const txAsset =
        assetType === 'XLM'
          ? Asset.native()
          : new Asset('USDC', TESTNET_USDC_ISSUER);

      const tx = new TransactionBuilder(sourceAccount, {
        fee: '100',
        networkPassphrase: Networks.TESTNET,
      })
        .addOperation(
          Operation.payment({
            destination: recipient,
            asset: txAsset,
            amount: amount,
          })
        )
        .setTimeout(30)
        .build();

      const xdr = tx.toXDR();
      setPreparedXdr(xdr);
      setIsModalOpen(true);
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to prepare transaction');
    }
  };

  const handleConfirmTransaction = async () => {
    if (!preparedXdr) return;

    try {
      setErrorMessage(null);

      // Sponsor signer callback for the demo if user checked sponsorship
      const demoSponsorSigner = async (innerTxXdr: string) => {
        const demoSponsorKeypair = Keypair.random();
        const feeBump = createFeeBumpTransaction({
          innerTx: innerTxXdr,
          sponsorKeypair: demoSponsorKeypair,
          fee: '300',
          networkPassphrase: Networks.TESTNET,
        });
        return feeBump.toXDR();
      };

      const result = await sendTransactionAsync({
        xdr: preparedXdr,
        skipSimulation: true, // skip live Soroban RPC simulation if demo account unfunded
        autoPrependTrustline:
          autoTrustline && assetType === 'USDC'
            ? {
                assetCode: 'USDC',
                assetIssuer: TESTNET_USDC_ISSUER,
              }
            : undefined,
        sponsor: isSponsored ? { sponsorSigner: demoSponsorSigner } : false,
      });

      setTxResult({ hash: result.hash, ledger: result.ledger });
      setIsModalOpen(false);
    } catch (err: any) {
      setErrorMessage(err.message || 'Transaction submission failed');
      setIsModalOpen(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 backdrop-blur-sm shadow-xl mt-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <span>⚡</span> Payment & Sponsorship Playground
        </h3>
        <p className="text-xs text-slate-400 mt-1">
          Demonstrates gasless fee-bump envelope wrapping and pre-flight trustline guarantees.
        </p>
      </div>

      <form onSubmit={handlePrepareTransaction} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
            Recipient Stellar Address
          </label>
          <input
            type="text"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2.5 text-sm font-mono text-slate-200 focus:outline-none focus:border-blue-500 transition"
            placeholder="G..."
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Asset
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setAssetType('USDC')}
                className={`py-2 px-3 rounded-xl text-xs font-semibold transition border ${
                  assetType === 'USDC'
                    ? 'bg-blue-600/20 border-blue-500 text-blue-400'
                    : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                Circle USDC
              </button>
              <button
                type="button"
                onClick={() => setAssetType('XLM')}
                className={`py-2 px-3 rounded-xl text-xs font-semibold transition border ${
                  assetType === 'XLM'
                    ? 'bg-blue-600/20 border-blue-500 text-blue-400'
                    : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                Native XLM
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Amount
            </label>
            <input
              type="number"
              step="any"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition"
              required
            />
          </div>
        </div>

        <div className="pt-2 border-t border-slate-800/80 space-y-3">
          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={isSponsored}
              onChange={(e) => setIsSponsored(e.target.checked)}
              className="w-4 h-4 rounded border-slate-700 text-blue-600 focus:ring-0 bg-slate-950"
            />
            <div>
              <span className="text-xs font-semibold text-slate-200 group-hover:text-blue-400 transition flex items-center gap-1.5">
                <span>⚡</span> Sponsor Gas via Fee-Bump (User Pays $0.00)
              </span>
              <p className="text-[11px] text-slate-400">
                Wraps transaction in an outer FeeBump envelope signed by application relayer.
              </p>
            </div>
          </label>

          {assetType === 'USDC' && (
            <label className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={autoTrustline}
                onChange={(e) => setAutoTrustline(e.target.checked)}
                className="w-4 h-4 rounded border-slate-700 text-blue-600 focus:ring-0 bg-slate-950"
              />
              <div>
                <span className="text-xs font-semibold text-slate-200 group-hover:text-blue-400 transition flex items-center gap-1.5">
                  <span>🔄</span> Pre-Flight Auto-Trustline Prepend
                </span>
                <p className="text-[11px] text-slate-400">
                  Prepend changeTrust operation if destination or sender lacks USDC trustline.
                </p>
              </div>
            </label>
          )}
        </div>

        {errorMessage && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
            {errorMessage}
          </div>
        )}

        {txResult && (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs space-y-1">
            <div className="font-semibold flex items-center gap-1.5">
              <span>✓</span> Transaction Submitted Successfully!
            </div>
            <div className="font-mono text-[11px] break-all">
              Tx Hash: {txResult.hash}
            </div>
            <div>
              <a
                href={`https://stellar.expert/explorer/testnet/tx/${txResult.hash}`}
                target="_blank"
                rel="noreferrer"
                className="underline hover:text-emerald-300 transition text-[11px] inline-flex items-center gap-1"
              >
                View on Stellar Expert ↗
              </a>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-semibold text-sm transition shadow-lg shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? 'Processing Transaction...' : 'Preview & Sign Transaction'}
        </button>
      </form>

      {/* Blue UI Transaction Preview Modal */}
      <BlueTxPreviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmTransaction}
        isSponsored={isSponsored}
        isPending={isPending}
        diffs={[
          {
            asset: assetType,
            code: assetType,
            delta: `-${amount}`,
            direction: 'OUT',
          },
          ...(autoTrustline && assetType === 'USDC'
            ? [
                {
                  asset: 'USDC Trustline',
                  code: 'TRUSTLINE',
                  delta: '+Active',
                  direction: 'NEUTRAL' as const,
                },
              ]
            : []),
        ]}
      />
    </div>
  );
}
