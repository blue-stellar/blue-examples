'use client';

import React from 'react';

interface BlueLogoProps {
  size?: number;
  className?: string;
  shadowOffset?: number;
  animated?: boolean;
}

export function BlueLogo({
  size = 32,
  className = '',
  shadowOffset = 3,
  animated = false,
}: BlueLogoProps) {
  return (
    <div
      className={`relative inline-block select-none ${animated ? 'transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5' : ''} ${className}`}
      style={{
        width: size,
        height: size,
      }}
      aria-label="blue logo"
    >
      {/* Neo-brutalist hard black drop shadow */}
      <div
        className="absolute bg-black"
        style={{
          width: '100%',
          height: '100%',
          top: shadowOffset,
          left: shadowOffset,
        }}
      />
      {/* Pure monolithic blue square with solid black border */}
      <div
        className="relative w-full h-full bg-[#0052FF] border-[2.5px] border-black"
        style={{
          backgroundColor: '#0052FF',
        }}
      />
    </div>
  );
}
