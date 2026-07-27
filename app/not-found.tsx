import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-5 py-24 sm:px-8">
      <div className="text-center">
        <span className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <Compass className="h-6 w-6" />
        </span>
        <p className="text-sm font-medium text-primary">Lỗi 404</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Không tìm thấy trang này
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
          Đường dẫn có thể đã thay đổi hoặc nội dung đã được gỡ. Bạn thử quay lại trang chủ nhé.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            <ArrowLeft className="h-4 w-4" />
            Về trang chủ
          </Link>
          <Link
            href="/projects"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-medium transition-colors hover:bg-muted"
          >
            Xem dự án
          </Link>
        </div>
      </div>
    </div>
  );
}
