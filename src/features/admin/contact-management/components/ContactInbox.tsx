'use client';

import { useQuery } from '@tanstack/react-query';
import { formatDateTime } from '@/common/helpers/format';
import { EmptyState, ErrorState } from '@/components/shared/StateMessage';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import AdminHeading from '@/features/admin/shared/AdminHeading';
import { contactQueries } from '@/features/share/contact/contact.queries';

export default function ContactInbox() {
  const { data: items, isPending, error, refetch } = useQuery(contactQueries.all());

  return (
    <>
      <AdminHeading
        title="Lời nhắn"
        description="Gửi từ biểu mẫu ở trang Liên hệ, mới nhất ở trên."
      />
      {isPending ? (
        <Skeleton className="h-64" />
      ) : error ? (
        <ErrorState message={error.message} onRetry={() => refetch()} />
      ) : items.length === 0 ? (
        <EmptyState title="Chưa có lời nhắn nào" />
      ) : (
        <ul className="space-y-4">
          {items.map((item) => (
            <li key={item.id} className="rounded-lg border bg-surface p-5">
              <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
                <div className="min-w-0">
                  <h2 className="text-lg">{item.fullName}</h2>
                  <p className="break-all text-sm text-muted">{item.email}</p>
                </div>
                <p className="text-sm text-muted">{formatDateTime(item.createdAt)}</p>
              </div>
              {item.subject ? <p className="mt-4 font-medium">{item.subject}</p> : null}
              <p className="mt-2 max-w-[75ch] whitespace-pre-wrap break-words leading-relaxed">
                {item.message}
              </p>
              <Button asChild variant="outline" className="mt-5">
                <a
                  href={`mailto:${encodeURIComponent(item.email)}?subject=${encodeURIComponent(
                    `Re: ${item.subject || 'Lời nhắn của bạn'}`
                  )}`}
                >
                  Trả lời qua email
                </a>
              </Button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
