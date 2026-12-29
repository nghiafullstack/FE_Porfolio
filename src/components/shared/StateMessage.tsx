import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';

interface StateMessageProps {
  title: string;
  description?: ReactNode;
  action?: ReactNode;
}

/** Dùng cho danh sách trống. */
export function EmptyState({ title, description, action }: StateMessageProps) {
  return (
    <div className="rounded-lg border border-dashed px-6 py-12 sm:px-10">
      <p className="font-display text-xl font-semibold">{title}</p>
      {description ? <p className="mt-2 max-w-prose text-muted">{description}</p> : null}
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div role="alert" className="rounded-lg border px-6 py-10 sm:px-10">
      <p className="font-display text-xl font-semibold">Chưa tải được dữ liệu</p>
      <p className="mt-2 text-muted">{message}</p>
      <Button variant="outline" className="mt-6" onClick={onRetry}>
        Thử lại
      </Button>
    </div>
  );
}
