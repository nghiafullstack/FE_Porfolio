'use client';

import { useQuery } from '@tanstack/react-query';
import { PATH } from '@/common/constants';
import { formatMonth } from '@/common/helpers/format';
import PageHeading from '@/components/shared/PageHeading';
import SmartImage from '@/components/shared/SmartImage';
import { EmptyState, ErrorState } from '@/components/shared/StateMessage';
import { Skeleton } from '@/components/ui/skeleton';
import { certificateQueries } from '@/features/share/certificate/certificate.queries';
import { seoQueries } from '@/features/share/seo/seo.queries';

export default function CertificateList() {
  const { data: seo } = useQuery(seoQueries.byUrl(PATH.CERTIFICATES));
  const { data: items = [], isPending, error, refetch } = useQuery(certificateQueries.all());

  return (
    <>
      <PageHeading title={seo?.h1Override?.trim() || 'Bằng cấp và chứng chỉ'} />
      <div className="container pb-24">
        {isPending ? (
          <Skeleton className="h-64 w-full" />
        ) : error ? (
          <ErrorState message={error.message} onRetry={() => refetch()} />
        ) : items.length === 0 ? (
          <EmptyState
            title="Danh sách đang được cập nhật"
            description="Chứng chỉ sẽ xuất hiện ở đây khi được đăng."
          />
        ) : (
          <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <li key={item.id}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg border bg-surface">
                  <SmartImage src={item.imageUrl} alt={item.name} className="object-contain p-3" />
                </div>
                <h2 className="mt-4 text-xl leading-snug">{item.name}</h2>
                <p className="mt-1.5 text-muted">
                  {[item.organization, formatMonth(item.issueDate)].filter(Boolean).join(', ')}
                </p>
                {item.expirationDate ? (
                  <p className="mt-1 text-sm text-muted">
                    Hiệu lực đến {formatMonth(item.expirationDate)}
                  </p>
                ) : null}
                {item.credentialUrl ? (
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block text-link"
                  >
                    Xác minh chứng chỉ
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
