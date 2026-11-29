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
import { ZapIcon, RefreshCwIcon, CheckCircleIcon, ExternalLinkIcon } from './Icons';

const DEFAULT_USDC_ISSUER = 'GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5';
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
        // Fallback placeholder sequence for initial simulation
        sourceAccount = new Account(address, '1000');
      }

      const txAsset =
        assetType === 'XLM'
          ? Asset.native()
          : new Asset('USDC', DEFAULT_USDC_ISSUER);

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
                assetIssuer: DEFAULT_USDC_ISSUER,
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
    <div className="rounded-2xl border-2 border-black bg-slate-900/90 p-5 sm:p-6 shadow-[6px_6px_0px_#000000] mt-8 backdrop-blur-sm">
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0052FF]/10 border border-[#0052FF]/30 text-[#0052FF] font-mono text-xs font-bold uppercase tracking-wider mb-2">
          [ live transaction simulator ]
        </div>
        <h3 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2 uppercase tracking-tight">
          <ZapIcon size={20} className="text-[#0052FF]" /> Zero-Gas Payment &amp; Auto-Trustline Demo
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
          Test Blue&apos;s two core transaction superpowers: <strong>Gasless Fee Sponsorship</strong> (your dApp relayer pays the network fee so users pay $0.00 gas) and <strong>Pre-Flight Trustlines</strong> (automatically creates missing asset trustlines so tokens never fail to arrive).
        </p>
      </div>

      <form onSubmit={handlePrepareTransaction} className="space-y-4">
        <div>
          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-1.5">
            Recipient Stellar Address
          </label>
          <input
            type="text"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            className="w-full bg-slate-950 border-2 border-black rounded-xl px-4 py-2.5 text-xs sm:text-sm font-mono text-white focus:outline-none focus:border-[#0052FF] transition shadow-[2px_2px_0px_#000]"
            placeholder="G..."
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Asset
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setAssetType('USDC')}
                className={`py-2 px-3 rounded-xl text-xs font-mono font-bold transition border-2 border-black shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 ${
                  assetType === 'USDC'
                    ? 'bg-[#00F0FF] text-black'
                    : 'bg-slate-950 text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                Circle USDC
              </button>
              <button
                type="button"
                onClick={() => setAssetType('XLM')}
                className={`py-2 px-3 rounded-xl text-xs font-mono font-bold transition border-2 border-black shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 ${
                  assetType === 'XLM'
                    ? 'bg-[#0052FF] text-white'
                    : 'bg-slate-950 text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                Native XLM
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Amount
            </label>
            <input
              type="number"
              step="any"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-slate-950 border-2 border-black rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-[#0052FF] transition shadow-[2px_2px_0px_#000]"
              required
            />
          </div>
        </div>

        <div className="pt-3 border-t-2 border-black/40 space-y-3">
          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={isSponsored}
              onChange={(e) => setIsSponsored(e.target.checked)}
              className="w-4 h-4 rounded-md border-2 border-black text-[#0052FF] focus:ring-0 bg-slate-950"
            />
            <div>
              <span className="text-xs font-bold text-white group-hover:text-blue-300 transition flex items-center gap-1.5">
                <ZapIcon size={14} className="text-blue-400" /> Sponsor Gas via Fee-Bump (User Pays $0.00)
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
                className="w-4 h-4 rounded-md border-2 border-black text-[#0052FF] focus:ring-0 bg-slate-950"
              />
              <div>
                <span className="text-xs font-bold text-white group-hover:text-blue-300 transition flex items-center gap-1.5">
                  <RefreshCwIcon size={14} className="text-blue-400" /> Pre-Flight Auto-Trustline Prepend
                </span>
                <p className="text-[11px] text-slate-400">
                  Prepend changeTrust operation if destination or sender lacks USDC trustline.
                </p>
              </div>
            </label>
          )}
        </div>

        {errorMessage && (
          <div className="p-3 rounded-xl bg-red-950/80 border-2 border-red-500 text-red-200 text-xs font-mono">
            {errorMessage}
          </div>
        )}

        {txResult && (
          <div className="p-4 rounded-xl bg-emerald-950/80 border-2 border-emerald-500 text-emerald-200 text-xs space-y-1 font-mono">
            <div className="font-bold flex items-center gap-1.5 text-sm text-emerald-400">
              <CheckCircleIcon size={18} className="text-emerald-400" /> Transaction Submitted Successfully!
            </div>
            <div className="text-[11px] break-all">
              Tx Hash: {txResult.hash}
            </div>
            <div>
              <a
                href={`https://stellar.expert/explorer/testnet/tx/${txResult.hash}`}
                target="_blank"
                rel="noreferrer"
                className="underline hover:text-emerald-300 transition text-[11px] inline-flex items-center gap-1 font-bold"
              >
                <span>View on Stellar Expert</span>
                <ExternalLinkIcon size={12} />
              </a>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="w-full py-3.5 px-4 rounded-xl bg-[#0052FF] hover:bg-[#0045d8] text-white font-mono font-black uppercase text-sm border-2 border-black shadow-[4px_4px_0px_#000000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0px_#000] transition disabled:opacity-50 disabled:cursor-not-allowed"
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
