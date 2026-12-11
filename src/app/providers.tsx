'use client';

import React, { useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BlueClient, MockConnector, StellarWalletsKitAdapter } from '@blue-stellar/core';
import { PasskeyConnector } from '@blue-stellar/passkey';
import { BlueProvider } from '@blue-stellar/react';
import { Networks } from '@stellar/stellar-sdk';
import { PASSKEY_DEPLOYER, PASSKEY_WASM_HASH, TESTNET_RPC_URL } from '../lib/passkey-config';

/** Sends PasskeyConnector's deployment request to this app's /api/deploy-account. */
async function deploySmartAccount(request: unknown): Promise<void> {
  const res = await fetch('/api/deploy-account', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || `Deployment failed (${res.status})`);
  }
}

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
      rpcUrl: TESTNET_RPC_URL,
      networkPassphrase: Networks.TESTNET,
      connectors: [
        new PasskeyConnector({
          id: 'passkey',
          name: 'Passkey Smart Account',
          rpName: 'blue',
          networkPassphrase: Networks.TESTNET,
          rpcUrl: TESTNET_RPC_URL,
          wasmHash: PASSKEY_WASM_HASH,
          deployerAddress: PASSKEY_DEPLOYER,
          deploy: deploySmartAccount,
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
