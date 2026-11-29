'use client';

import React, { useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BlueClient, MockConnector, StellarWalletsKitAdapter } from '@blue-stellar/core';
import { PasskeyConnector } from '@blue-stellar/passkey';
import { BlueProvider } from '@blue-stellar/react';
import { Networks } from '@stellar/stellar-sdk';

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 5_000,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  const [blueClient] = useState(() => {
    return new BlueClient({
      rpcUrl: 'https://soroban-testnet.stellar.org',
      networkPassphrase: Networks.TESTNET,
      connectors: [
        new PasskeyConnector({
          id: 'passkey',
          name: 'Passkey Smart Account',
          rpName: 'Blue Stellar Demo',
          networkPassphrase: Networks.TESTNET,
        }),
        new StellarWalletsKitAdapter({
          id: 'stellar-kit',
          name: 'Freighter / Stellar Wallets',
        }),
        new MockConnector({
          id: 'dev-wallet',
          name: 'Developer Test Account',
          networkPassphrase: Networks.TESTNET,
        }),
      ],
    });
  });

  return (
    <QueryClientProvider client={queryClient}>
      <BlueProvider client={blueClient} autoConnect={true}>
        {children}
      </BlueProvider>
    </QueryClientProvider>
  );
}
