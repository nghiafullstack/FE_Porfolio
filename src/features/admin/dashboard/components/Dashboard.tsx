'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { PATH } from '@/common/constants';
import { formatDateTime } from '@/common/helpers/format';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import AdminHeading from '@/features/admin/shared/AdminHeading';
import { certificateQueries } from '@/features/share/certificate/certificate.queries';
import { contactQueries } from '@/features/share/contact/contact.queries';
import { dashboardQueries } from '@/features/share/dashboard/dashboard.queries';
import { projectQueries } from '@/features/share/project/project.queries';
import ViewsChart from './ViewsChart';

const number = new Intl.NumberFormat('vi-VN');

export default function Dashboard() {
  const { data, isPending, error, refetch } = useQuery(dashboardQueries.summary());
  // Đếm từ danh sách riêng để Google Analytics có lỗi thì các con số này vẫn hiện
  const { data: projects } = useQuery(projectQueries.admin());
  const { data: certificates } = useQuery(certificateQueries.all());
  const { data: contacts } = useQuery(contactQueries.all());

  const stats = [
    { label: 'Lượt xem 7 ngày qua', value: data?.stats.totalViews, href: null },
    { label: 'Dự án', value: projects?.length, href: PATH.ADMIN_PROJECTS },
    { label: 'Chứng chỉ', value: certificates?.length, href: PATH.ADMIN_CERTIFICATES },
    { label: 'Lời nhắn', value: contacts?.length, href: PATH.ADMIN_CONTACTS },
  ];

  return (
    <>
      <AdminHeading title="Tổng quan" />
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border bg-border lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="relative bg-surface p-5">
            <dt className="text-sm text-muted">
              {stat.href ? (
                <Link href={stat.href} className="after:absolute after:inset-0 hover:underline">
                  {stat.label}
                </Link>
              ) : (
                stat.label
              )}
            </dt>
            <dd className="mt-1 font-display text-3xl font-semibold">
              {stat.value === undefined ? '–' : number.format(stat.value)}
            </dd>
          </div>
        ))}
      </dl>
      <section className="mt-8 rounded-lg border bg-surface p-5 sm:p-6">
        <h2 className="text-xl">Lượt xem theo ngày</h2>
        {error ? (
          <div className="mt-3">
            <p className="text-muted">
              Chưa lấy được số liệu từ Google Analytics. Kiểm tra biến GA4_CREDENTIALS_JSON ở
              backend nếu lỗi kéo dài.
            </p>
            <Button variant="outline" className="mt-4" onClick={() => refetch()}>
              Thử lại
            </Button>
          </div>
        ) : isPending ? (
          <Skeleton className="mt-6 h-64" />
        ) : data.chartData.length > 0 ? (
          <ViewsChart data={data.chartData} />
        ) : (
          <p className="mt-3 text-muted">
            Google Analytics chưa trả về lượt xem nào trong 7 ngày qua.
          </p>
        )}
      </section>
      {contacts && contacts.length > 0 ? (
        <section className="mt-8">
          <div className="flex items-baseline justify-between">
            <h2 className="text-xl">Lời nhắn mới nhất</h2>
            <Link href={PATH.ADMIN_CONTACTS} className="text-link text-sm">
              Xem tất cả
            </Link>
          </div>
          <ul className="mt-3 divide-y rounded-lg border bg-surface">
            {contacts.slice(0, 3).map((item) => (
              <li key={item.id} className="px-5 py-4">
                <p className="flex flex-wrap justify-between gap-x-4">
                  <span className="font-medium">{item.fullName}</span>
                  <span className="text-sm text-muted">{formatDateTime(item.createdAt)}</span>
                </p>
                <p className="mt-1 line-clamp-1 text-sm text-muted">{item.message}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}
