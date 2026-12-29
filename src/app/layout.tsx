import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Be_Vietnam_Pro, Bricolage_Grotesque } from 'next/font/google';
import { SITE, SITE_URL } from '@/common/constants';
import AppProviders from '@/common/providers/AppProviders';
import './globals.css';

const sans = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-sans',
});

const display = Bricolage_Grotesque({
  subsets: ['latin', 'vietnamese'],
  display: 'swap',
  variable: '--font-display',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE.name}, ${SITE.role}`, template: `%s | ${SITE.name}` },
  authors: [{ name: SITE.name, url: SITE_URL }],
  icons: { icon: '/icon.ico', apple: '/icon.png' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#0c0d12' },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" className={`${sans.variable} ${display.variable}`} suppressHydrationWarning>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
