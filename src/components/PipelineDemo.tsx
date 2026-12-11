'use client';

import React, { useEffect, useState } from 'react';

const STEPS = [
  { label: 'Simulate', detail: 'Soroban RPC · resources + auth applied', result: '−25.00 USDC' },
  { label: 'Trustline', detail: 'USDC line checked · reserve OK', result: 'ok' },
  { label: 'Sign', detail: 'Passkey · Face ID', result: 'secp256r1' },
  { label: 'Sponsor', detail: 'Fee bump from your relayer', result: '0 XLM' },
  { label: 'Confirm', detail: 'Included in ledger 1,284,901', result: 'success' },
] as const;

const STEP_MS = 900;
const HOLD_MS = 2600;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

/**
 * Illustration of useSendTransaction's pipeline. Loops through the steps;
 * with reduced motion it shows the finished state.
 */
export function PipelineDemo() {
  const reduced = usePrefersReducedMotion();
  // Number of completed steps; STEPS.length means done.
  const [done, setDone] = useState(0);

  useEffect(() => {
    if (reduced) {
      setDone(STEPS.length);
      return;
    }
    const delay = done >= STEPS.length ? HOLD_MS : STEP_MS;
    const t = setTimeout(() => setDone((d) => (d >= STEPS.length ? 0 : d + 1)), delay);
    return () => clearTimeout(t);
  }, [done, reduced]);

  const finished = done >= STEPS.length;

  return (
    <figure
      className="relative rounded-2xl border-2 border-ink bg-surface shadow-hard-lg"
      aria-label="Illustration: what useSendTransaction does for one transfer"
    >
      {/* Code header */}
      <div className="rounded-t-[14px] border-b-2 border-ink bg-code px-5 py-4 font-mono text-[12.5px] leading-relaxed text-code-text">
        <span className="text-code-muted">await</span> <span className="text-code-accent">sendTransactionAsync</span>
        {'({'}
        <br />
        <span className="pl-4">xdr,</span> <span className="text-code-muted">sponsor:</span>{' '}
        <span className="text-[#ffd866]">true</span>
        <br />
        {'})'}
        <span className={`ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-code-accent ${finished ? 'opacity-0' : 'animate-blink'}`} />
      </div>

      {/* Steps */}
      <ol className="divide-y-2 divide-dashed divide-hair px-5" aria-live="off">
        {STEPS.map((step, i) => {
          const state = i < done ? 'done' : i === done ? 'running' : 'waiting';
          return (
            <li key={step.label} className="flex items-center gap-4 py-3.5">
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-2 font-mono text-[11px] font-bold transition-colors duration-200 ${
                  state === 'done'
                    ? 'border-ink bg-blue text-white'
                    : state === 'running'
                      ? 'border-ink bg-marker text-ink'
                      : 'border-hair bg-paper text-ink-faint'
                }`}
                aria-hidden="true"
              >
                {state === 'done' ? '✓' : String(i + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0 flex-1">
                <div className={`text-sm font-bold ${state === 'waiting' ? 'text-ink-faint' : 'text-ink'}`}>{step.label}</div>
                <div className="truncate font-mono text-[11px] text-ink-soft">{step.detail}</div>
              </div>
              <span
                className={`shrink-0 font-mono text-xs font-semibold transition-opacity duration-200 ${
                  state === 'done' ? 'opacity-100' : 'opacity-0'
                } ${step.result === '0 XLM' ? 'rounded bg-go-tint px-1.5 py-0.5 text-go' : 'text-ink'}`}
              >
                {step.result}
              </span>
            </li>
          );
        })}
      </ol>

      {/* Receipt footer */}
      <figcaption className="flex items-center justify-between gap-3 rounded-b-[14px] border-t-2 border-ink bg-paper px-5 py-3 font-mono text-[11px]">
        <span className="text-ink-soft">one hook · five steps</span>
        <span
          className={`rounded-full border-2 border-ink px-2.5 py-0.5 font-bold transition-colors duration-200 ${
            finished ? 'bg-go text-white' : 'bg-surface text-ink'
          }`}
        >
          {finished ? 'Confirmed' : 'Pending…'}
        </span>
      </figcaption>
    </figure>
  );
}
