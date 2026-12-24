'use client';

import React, { useState } from 'react';
import { CheckIcon, CopyIcon, ExternalLinkIcon, GithubIcon } from './Icons';
import { PASSKEY_DEPLOYER, PASSKEY_WASM_HASH } from '../lib/passkey-config';

const PROTOCOL_SPECS = [
  {
    spec: 'CAP-0051 · secp256r1',
    title: 'Native Soroban passkey auth',
    body: 'Smart accounts implement CustomAccountInterface::__check_auth using Soroban’s native secp256r1_verify host function, enforcing WebAuthn UP+UV flags, low-S signatures, and payload challenge binding.',
  },
  {
    spec: 'CAP-0015 · Fee-Bump',
    title: 'Consensus-level gas sponsorship',
    body: 'Relayers wrap signed transactions in Stellar FeeBumpTransaction envelopes so apps cover network and Soroban resource fees directly — no paymaster smart contract required.',
  },
  {
    spec: 'SEP-41 & Trustlines',
    title: 'Reserve math & simulation diffs',
    body: 'Computes exact 0.5 XLM subentry reserves (including selling liabilities and sponsored entries), prepends changeTrust on classic payments, and decodes SEP-41 transfer events into balance diffs.',
  },
  {
    spec: 'G… + C… Unified',
    title: 'Classic wallets & Soroban accounts',
    body: 'One client and React hook surface for both Freighter / Albedo / xBull / LOBSTR (Stellar Wallets Kit) and Soroban C… smart accounts, including Stellar Asset Contract (SAC) balances.',
  },
];

export function StellarAlignment() {
  const [copiedWasm, setCopiedWasm] = useState(false);

  const copyWasm = async () => {
    try {
      await navigator.clipboard.writeText(PASSKEY_WASM_HASH);
      setCopiedWasm(true);
      setTimeout(() => setCopiedWasm(false), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <section aria-labelledby="stellar-heading" className="pt-28">
      <div className="mb-10 max-w-2xl">
        <p className="eyebrow">Stellar &amp; Soroban protocol alignment</p>
        <h2
          id="stellar-heading"
          className="mt-3 font-display text-4xl font-extrabold leading-[1] tracking-[-0.035em] sm:text-5xl"
        >
          Engineered for Stellar’s native primitives.
        </h2>
      </div>

      {/* Protocol spec grid */}
      <div className="grid gap-[2px] overflow-hidden rounded-2xl border-2 border-ink bg-ink shadow-hard sm:grid-cols-2">
        {PROTOCOL_SPECS.map((item) => (
          <div key={item.spec} className="bg-surface p-6 sm:p-7">
            <span className="inline-block rounded-md border-2 border-ink bg-marker px-2 py-0.5 font-mono text-[11px] font-bold text-ink">
              {item.spec}
            </span>
            <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.02em] text-ink">{item.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{item.body}</p>
          </div>
        ))}
      </div>

      {/* On-chain verification + open source contributor strip */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="card flex flex-col justify-between p-6 sm:p-7">
          <div>
            <p className="eyebrow">On-chain verification · Stellar Testnet</p>
            <h3 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.025em]">
              Live Soroban Smart Account WASM
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Uploaded once on Stellar Testnet and reused by both this demo and SnowMotion to deploy deterministic per-passkey{' '}
              <code className="code-inline">C…</code> smart accounts with automatic 30/60-day instance TTL extension.
            </p>

            <div className="mt-5 space-y-2.5">
              <div className="flex items-center justify-between gap-2 rounded-lg border-2 border-ink bg-paper px-3 py-2 font-mono text-xs">
                <span className="min-w-0 truncate">
                  <span className="font-bold text-ink">WASM:</span>{' '}
                  <span className="text-ink-soft">{PASSKEY_WASM_HASH}</span>
                </span>
                <button
                  type="button"
                  onClick={copyWasm}
                  className="inline-flex shrink-0 items-center gap-1 rounded border border-ink bg-surface px-2 py-0.5 text-[11px] font-bold text-ink hover:bg-marker"
                  aria-label="Copy WASM hash"
                >
                  {copiedWasm ? <CheckIcon size={11} className="text-go" /> : <CopyIcon size={11} />}
                  {copiedWasm ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div className="flex items-center justify-between gap-2 rounded-lg border-2 border-ink bg-paper px-3 py-2 font-mono text-xs">
                <span className="min-w-0 truncate">
                  <span className="font-bold text-ink">Deployer:</span>{' '}
                  <span className="text-ink-soft">{PASSKEY_DEPLOYER}</span>
                </span>
                <a
                  href={`https://stellar.expert/explorer/testnet/account/${PASSKEY_DEPLOYER}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 font-bold text-blue hover:underline"
                >
                  Stellar Expert <ExternalLinkIcon size={11} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="card flex flex-col justify-between bg-ink p-6 text-paper sm:p-7">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-marker">
              Open source · MIT licensed
            </p>
            <h3 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.025em] text-white">
              Built for Stellar contributors.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-paper/75">
              Five public repositories across Rust/Soroban (<code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-paper">wasm32v1-none</code>),
              TypeScript, React, and Next.js — complete with scoped <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-marker">good first issue</code>{' '}
              tasks, automated CI, security policies, and architecture docs.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/blue-stellar"
              target="_blank"
              rel="noreferrer"
              className="btn bg-marker text-ink hover:bg-[#ffea75]"
            >
              <GithubIcon size={15} /> Explore blue-stellar
            </a>
            <a
              href="https://github.com/orgs/blue-stellar/repositories"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-[10px] border-2 border-paper/40 px-4 py-2.5 text-sm font-bold text-paper transition-colors hover:border-paper hover:bg-white/10"
            >
              Browse repos &amp; issues <ExternalLinkIcon size={13} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
