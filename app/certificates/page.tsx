'use client';

import { useMemo, useState } from 'react';
import { Award } from 'lucide-react';
import CertificateCard from '@/components/CertificateCard';
import Reveal from '@/components/Reveal';
import EmptyState from '@/components/EmptyState';
import ErrorState from '@/components/ErrorState';
import { Skeleton } from '@/components/ui/skeleton';
import { useCertificates, useSeo } from '@/hooks/queries';
import { cn } from '@/lib/utils';

const ALL = 'Tất cả';

export default function CertificatesPage() {
  const { data: seo } = useSeo('/certificates');
  const { data: certificates = [], isLoading, isError, refetch, isFetching } = useCertificates();
  const [activeOrg, setActiveOrg] = useState(ALL);

  // Danh sách tổ chức lấy từ dữ liệu thật thay vì hardcode
  const organizations = useMemo(() => {
    const names = new Set(certificates.map((cert) => cert.organization).filter(Boolean));
    return [ALL, ...Array.from(names).sort((a, b) => a.localeCompare(b))];
  }, [certificates]);

  const filtered = useMemo(
    () =>
      activeOrg === ALL
        ? certificates
        : certificates.filter((cert) => cert.organization === activeOrg),
    [certificates, activeOrg],
  );

  return (
    <div className="px-5 pb-24 pt-28 sm:px-8 md:pt-36">
      <div className="container-page">
        <header className="max-w-3xl">
          <span className="eyebrow">Chứng chỉ</span>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            {seo?.h1Override?.trim() || 'Bằng cấp & chứng chỉ chuyên môn'}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            {seo?.description?.trim() ||
              'Minh chứng cho quá trình học liên tục và làm chủ các công nghệ đang dùng trong công việc hằng ngày.'}
          </p>

          <dl className="mt-10 flex flex-wrap gap-10 border-t border-border pt-8">
            <div>
              <dt className="text-xs text-muted-foreground">Tổng số chứng chỉ</dt>
              <dd className="mt-1 text-3xl font-semibold tabular-nums">{certificates.length}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Tổ chức cấp</dt>
              <dd className="mt-1 text-3xl font-semibold tabular-nums">
                {Math.max(organizations.length - 1, 0)}
              </dd>
            </div>
          </dl>
        </header>

        {organizations.length > 1 ? (
          <div className="mt-12 flex flex-wrap gap-2 border-y border-border py-5">
            {organizations.map((org) => (
              <button
                key={org}
                type="button"
                onClick={() => setActiveOrg(org)}
                aria-pressed={activeOrg === org}
                className={cn(
                  'rounded-full border px-4 py-1.5 text-sm font-medium transition-colors',
                  activeOrg === org
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-border bg-card text-muted-foreground hover:text-foreground',
                )}
              >
                {org}
              </button>
            ))}
          </div>
        ) : null}

        <div className="mt-10">
          {isError ? (
            <ErrorState onRetry={() => refetch()} isRetrying={isFetching} />
          ) : isLoading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <Skeleton key={index} className="h-[400px] rounded-2xl" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <EmptyState
              icon={<Award className="h-6 w-6" />}
              title="Hành trình vẫn đang tiếp tục"
              description="Các chứng chỉ chuyên sâu sẽ được cập nhật tại đây ngay khi tôi hoàn thành."
            />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((certificate, index) => (
                <Reveal key={certificate.id} delay={(index % 3) * 80}>
                  <CertificateCard certificate={certificate} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
