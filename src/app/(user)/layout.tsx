import type { ReactNode } from 'react';
import Script from 'next/script';
import { GA_MEASUREMENT_ID } from '@/common/constants';
import Footer from '@/components/footer';
import Header from '@/components/header';

export default function UserLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      {/* Đặt ở đây thay vì layout gốc để trang admin không bị tính lượt xem.
          Chỉ chạy bản production, tránh lượt xem khi dev lẫn vào số liệu. */}
      {process.env.NODE_ENV === 'production' ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} />
          <Script id="google-analytics">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}');`}
          </Script>
        </>
      ) : null}
    </div>
  );
}
