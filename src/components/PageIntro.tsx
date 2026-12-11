import React from 'react';
import Link from 'next/link';

interface PageIntroProps {
  crumb: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}

/** Breadcrumb, page title and lead paragraph for inner pages. */
export function PageIntro({ crumb, title, children }: PageIntroProps) {
  return (
    <div className="max-w-3xl pb-10 pt-12 sm:pt-16">
      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 font-mono text-xs">
        <Link href="/" className="text-ink-soft hover:text-ink">
          blue
        </Link>
        <span className="text-ink-faint">/</span>
        <span className="font-semibold text-ink">{crumb}</span>
      </nav>
      <h1 className="font-display text-5xl font-extrabold leading-[0.95] tracking-[-0.04em] sm:text-6xl">{title}</h1>
      {children && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{children}</p>}
    </div>
  );
}
