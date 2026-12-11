'use client';

import React from 'react';

interface BlueLogoProps {
  size?: number;
  className?: string;
  shadowOffset?: number;
  animated?: boolean;
}

/** The blue square: solid brand blue, ink stroke, hard ink shadow. */
export function BlueLogo({ size = 32, className = '', shadowOffset = 3, animated = false }: BlueLogoProps) {
  return (
    <span
      className={`relative inline-block shrink-0 select-none ${
        animated ? 'transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5' : ''
      } ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <span
        className="absolute bg-ink"
        style={{ width: '100%', height: '100%', top: shadowOffset, left: shadowOffset }}
      />
      <span
        className="relative block h-full w-full border-ink bg-blue"
        style={{ borderWidth: Math.max(1.5, size / 11) }}
      />
    </span>
  );
}
