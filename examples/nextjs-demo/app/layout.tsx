import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
// Keep layout server-only and avoid passing complex objects to client components

const inter = Inter({ subsets: ['latin'] });

const title = 'Onkey: self-hosted email login with smart contract wallets';
const description =
  'Open-source web3 login you host yourself. People sign in with an email code and get an ERC-4337 smart account. React SDK on npm as @onkey/sdk.';

export const metadata: Metadata = {
  metadataBase: new URL('https://onkey.somehowliving.tech'),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: 'Onkey', url: '/', title, description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
