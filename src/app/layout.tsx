import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { Providers } from './providers';

// Self-hosted variable fonts (SIL OFL, see ./fonts/LICENSE-*.txt). Bundled rather
// than fetched from Google Fonts at build time, which made deploys flaky.
const display = localFont({
  src: './fonts/BricolageGrotesque-Variable.woff2',
  weight: '200 800',
  variable: '--font-display',
  display: 'swap',
});

const sans = localFont({
  src: './fonts/InstrumentSans-Variable.woff2',
  weight: '400 700',
  variable: '--font-sans',
  display: 'swap',
});

const mono = localFont({
  src: './fonts/JetBrainsMono-Variable.woff2',
  weight: '100 800',
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://blue.izuaba.xyz'),
  title: {
    default: 'blue — passkeys, gasless transactions and reactive state for Stellar',
    template: '%s · blue',
  },
  description:
    'Open-source TypeScript & Soroban SDK for Stellar: CAP-0051 WebAuthn passkey smart accounts, CAP-0015 fee-bump sponsorship, automatic trustlines, and reactive React hooks.',
  openGraph: {
    title: 'blue — Open-source Stellar & Soroban SDK',
    description:
      'Passkey smart accounts, zero-gas fee bumps, automated trustlines, and themeable React UI for Stellar and Soroban.',
    url: 'https://blue.izuaba.xyz',
    siteName: 'blue',
    type: 'website',
  },
  icons: {
    icon: '/icon.svg',
  },
};

export const viewport: Viewport = {
  themeColor: '#f4f1e8',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // Stellar Wallets Kit sets --swk-* CSS variables on <html> before hydration.
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
