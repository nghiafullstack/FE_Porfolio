'use client';

import { useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { PATH } from '@/common/constants';
import { useToken } from '@/lib/hooks/useToken';
import { ErrorState } from '@/components/shared/StateMessage';
import { useMe } from '@/features/share/auth/use-auth';

/**
 * Chỉ để điều hướng cho đúng. Dữ liệu được bảo vệ ở backend: thiếu token hợp lệ thì
 * mọi API quản trị đều trả 401.
 */
export default function AdminGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const token = useToken();
  const { data: user, error, refetch } = useMe();

  useEffect(() => {
    if (token === null) router.replace(PATH.ADMIN_LOGIN);
  }, [token, router]);

  if (token && user) return children;

  return (
    <div className="container flex min-h-dvh items-center justify-center">
      {token && error ? (
        <ErrorState message={error.message} onRetry={() => refetch()} />
      ) : (
        <p role="status" className="text-muted">
          Đang kiểm tra phiên đăng nhập
        </p>
      )}
    </div>
  );
}
