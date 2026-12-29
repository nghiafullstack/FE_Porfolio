'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import type { TechStack } from '@/common/interfaces';
import { EmptyState, ErrorState } from '@/components/shared/StateMessage';
import { Skeleton } from '@/components/ui/skeleton';
import AdminHeading from '@/features/admin/shared/AdminHeading';
import RowActions from '@/features/admin/shared/RowActions';
import { TECH_CATEGORIES, techStackQueries } from '@/features/share/tech-stack/tech-stack.queries';
import { useDeleteTechStack } from '@/features/share/tech-stack/use-tech-stack-mutations';
import TechStackForm from './TechStackForm';

export default function TechStackManager() {
  const { data: items, isPending, error, refetch } = useQuery(techStackQueries.all());
  const remove = useDeleteTechStack();
  const [editing, setEditing] = useState<TechStack | null>(null);

  const onDelete = (item: TechStack) =>
    remove.mutate(item.id, {
      onSuccess: () => {
        toast.success(`Đã xoá ${item.name}`);
        setEditing((current) => (current?.id === item.id ? null : current));
      },
      onError: () =>
        toast.error(`Chưa xoá được ${item.name}`, {
          description: 'Nếu có dự án đang dùng, bỏ chọn công nghệ này ở dự án đó rồi thử lại.',
        }),
    });

  return (
    <>
      <AdminHeading title="Công nghệ" description="Hiện ở trang chủ và trong từng dự án." />
      <div className="grid gap-10 lg:grid-cols-[1fr_18rem]">
        <section className="order-2 min-w-0 space-y-8 lg:order-1">
          {isPending ? (
            <Skeleton className="h-64" />
          ) : error ? (
            <ErrorState message={error.message} onRetry={() => refetch()} />
          ) : items.length === 0 ? (
            <EmptyState
              title="Chưa có công nghệ nào"
              description="Thêm công nghệ trước, rồi gắn vào dự án."
            />
          ) : (
            TECH_CATEGORIES.map((category) => {
              const group = items.filter((item) => item.category === category.value);
              if (group.length === 0) return null;
              return (
                <div key={category.value}>
                  <h2 className="text-lg">{category.label}</h2>
                  <ul className="mt-2 divide-y rounded-lg border bg-surface">
                    {group.map((item) => (
                      <li key={item.id} className="flex items-center gap-3 py-1.5 pl-4 pr-1.5">
                        {item.iconUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={item.iconUrl} alt="" className="h-6 w-6 object-contain" />
                        ) : null}
                        <span className="min-w-0 flex-1 truncate">{item.name}</span>
                        <RowActions
                          name={item.name}
                          disabled={remove.isPending}
                          onEdit={() => setEditing(item)}
                          onDelete={() => onDelete(item)}
                          deleteNote="Công nghệ này sẽ biến mất khỏi trang khách."
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })
          )}
        </section>

        <div className="order-1 lg:order-2">
          {/* key đổi thì dựng form mới với đúng dữ liệu của mục được chọn */}
          <TechStackForm
            key={editing?.id ?? 'new'}
            item={editing ?? undefined}
            onDone={() => setEditing(null)}
          />
        </div>
      </div>
    </>
  );
}
