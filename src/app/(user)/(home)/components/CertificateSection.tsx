'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { PATH } from '@/common/constants';
import { formatMonth } from '@/common/helpers/format';
import { certificateQueries } from '@/features/share/certificate/certificate.queries';

export default function CertificateSection() {
  const { data: certificates = [] } = useQuery(certificateQueries.all());
  if (certificates.length === 0) return null;

  return (
    <section className="border-t">
      <div className="container py-20 sm:py-28">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="section-title">Chứng chỉ</h2>
          <Link href={PATH.CERTIFICATES} className="text-link">
            Xem chi tiết
          </Link>
        </div>
        <ul className="mt-8 divide-y border-y">
          {certificates.slice(0, 5).map((item) => (
            <li
              key={item.id}
              className="grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[1fr_14rem_5rem] sm:items-baseline"
            >
              <p className="text-lg font-medium">{item.name}</p>
              <p className="text-muted">{item.organization}</p>
              <p className="text-sm tabular-nums text-muted sm:text-right">
                {formatMonth(item.issueDate)}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
