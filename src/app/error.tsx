'use client';

import { Button } from '@/components/ui/button';

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="container flex min-h-dvh flex-col items-start justify-center py-20">
      <h1 className="page-title">Trang gặp lỗi khi hiển thị</h1>
      <p className="mt-5 text-lg text-muted">Bạn thử tải lại. Nếu vẫn lỗi, nhắn tôi biết nhé.</p>
      <Button className="mt-8" onClick={reset}>
        Tải lại
      </Button>
    </main>
  );
}
