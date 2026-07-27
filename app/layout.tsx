import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Script from 'next/script';
import { AppProviders } from './Provider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SocialFloating from '@/components/SocialFloating';
import { Toaster } from '@/components/ui/sonner';
import { buildMetadata } from '@/lib/seo';
import { SITE } from '@/lib/config';

const inter = Inter({
  subsets: ['latin', 'vietnamese'],
  display: 'swap',
  variable: '--font-sans',
});

const GA_MEASUREMENT_ID = 'G-CG26SFBGYE';

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await buildMetadata('/', {
    title: `${SITE.name} | Fullstack Developer`,
    description:
      'Fullstack Developer tại Hà Nội. Tôi xây dựng sản phẩm web từ kiến trúc backend đến giao diện, tập trung vào hiệu năng và trải nghiệm người dùng.',
    keywords: 'nghĩa fullstack, web developer, portfolio, reactjs, nextjs, spring boot',
  });

  return {
    ...metadata,
    themeColor: [
      { media: '(prefers-color-scheme: light)', color: '#fbfbfd' },
      { media: '(prefers-color-scheme: dark)', color: '#0b0b0f' },
    ],
    icons: {
      icon: '/icon.ico',
      shortcut: '/icon.ico',
      apple: '/icon.png',
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans">
        <AppProviders>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <SocialFloating />
          <Toaster position="top-center" richColors />
        </AppProviders>

        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
