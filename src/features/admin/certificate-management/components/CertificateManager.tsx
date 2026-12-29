'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import type { Certificate } from '@/common/interfaces';
import { formatMonth } from '@/common/helpers/format';
import { EmptyState, ErrorState } from '@/components/shared/StateMessage';
import { Skeleton } from '@/components/ui/skeleton';
import AdminHeading from '@/features/admin/shared/AdminHeading';
import RowActions from '@/features/admin/shared/RowActions';
import { certificateQueries } from '@/features/share/certificate/certificate.queries';
import { useDeleteCertificate } from '@/features/share/certificate/use-certificate-mutations';
import CertificateForm from './CertificateForm';

export default function CertificateManager() {
  const { data: items, isPending, error, refetch } = useQuery(certificateQueries.all());
  const remove = useDeleteCertificate();
  const [editing, setEditing] = useState<Certificate | null>(null);

  const onDelete = (item: Certificate) =>
    remove.mutate(item.id, {
      onSuccess: () => {
        toast.success(`Đã xoá "${item.name}"`);
        setEditing((current) => (current?.id === item.id ? null : current));
      },
      onError: (err) => toast.error(err.message),
    });

  return (
    <>
      <AdminHeading
        title="Chứng chỉ"
        description="Hiện ở trang chủ và trang Chứng chỉ, mới nhất ở trên."
      />
      <div className="grid gap-10 lg:grid-cols-[1fr_20rem]">
        <section className="order-2 min-w-0 lg:order-1">
          {isPending ? (
            <Skeleton className="h-64" />
          ) : error ? (
            <ErrorState message={error.message} onRetry={() => refetch()} />
          ) : items.length === 0 ? (
            <EmptyState
              title="Chưa có chứng chỉ nào"
              description="Điền thông tin để thêm cái đầu tiên."
            />
          ) : (
            <ul className="divide-y rounded-lg border bg-surface">
              {items.map((item) => (
                <li key={item.id} className="flex items-center gap-3 py-3 pl-4 pr-1.5">
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">{item.name}</p>
                    <p className="mt-1 text-sm text-muted">
                      {[item.organization, formatMonth(item.issueDate)].filter(Boolean).join(', ')}
                    </p>
                  </div>
                  <RowActions
                    name={item.name}
                    disabled={remove.isPending}
                    onEdit={() => setEditing(item)}
                    onDelete={() => onDelete(item)}
                    deleteNote="Chứng chỉ này sẽ biến mất khỏi trang khách và không khôi phục được."
                  />
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className="order-1 lg:order-2">
          {/* key đổi thì dựng form mới với đúng dữ liệu của mục được chọn */}
          <CertificateForm
            key={editing?.id ?? 'new'}
            item={editing ?? undefined}
            onDone={() => setEditing(null)}
          />
        </div>
      </div>
    </>
  );
}
