import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MICE — Marketplace',
  description: 'MICE online marketplace ecosystem',
  icons: {
    icon: '/branding/mice-logo.png',
    apple: '/branding/mice-logo.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
