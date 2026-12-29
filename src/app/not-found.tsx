import Link from 'next/link';
import { PATH } from '@/common/constants';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <main className="container flex min-h-dvh flex-col items-start justify-center py-20">
      <h1 className="page-title">Trang này không còn ở đây</h1>
      <p className="mt-5 text-lg text-muted">
        Đường dẫn có thể đã đổi, hoặc nội dung đã được gỡ xuống.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild>
          <Link href={PATH.HOME}>Về trang chủ</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href={PATH.PROJECTS}>Xem dự án</Link>
        </Button>
      </div>
    </main>
  );
}
