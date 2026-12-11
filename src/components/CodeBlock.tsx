'use client';

import React, { useState } from 'react';
import { CheckIcon, CopyIcon } from './Icons';

interface CodeBlockProps {
  code: string;
  filename?: string;
  /** Cap height and scroll long snippets. */
  maxHeight?: number;
  className?: string;
}

/** Dark code panel with filename tab and copy button. */
export function CodeBlock({ code, filename, maxHeight, className = '' }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard can be blocked; nothing useful to do.
    }
  };

  return (
    <div className={`overflow-hidden rounded-xl border-2 border-ink bg-code shadow-hard ${className}`}>
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </span>
          {filename && <span className="truncate font-mono text-[11px] text-code-muted">{filename}</span>}
        </div>
        <button
          type="button"
          onClick={copy}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[11px] font-semibold text-code-muted transition-colors hover:bg-white/10 hover:text-code-text"
          aria-label={copied ? 'Copied' : `Copy ${filename ?? 'code'}`}
        >
          {copied ? <CheckIcon size={12} className="text-[#6ee7a8]" /> : <CopyIcon size={12} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre
        className="overflow-auto p-4 font-mono text-[12.5px] leading-[1.7] text-code-text"
        style={maxHeight ? { maxHeight } : undefined}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}
