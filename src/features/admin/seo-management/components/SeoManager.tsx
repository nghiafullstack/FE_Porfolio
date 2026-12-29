'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { PATH } from '@/common/constants';
import { ErrorState } from '@/components/shared/StateMessage';
import { Field, Select } from '@/components/ui/field';
import { Skeleton } from '@/components/ui/skeleton';
import AdminHeading from '@/features/admin/shared/AdminHeading';
import { projectQueries } from '@/features/share/project/project.queries';
import { seoQueries } from '@/features/share/seo/seo.queries';
import SeoForm from './SeoForm';

const PAGES = [
  { url: PATH.HOME, label: 'Trang chủ' },
  { url: PATH.PROJECTS, label: 'Danh sách dự án' },
  { url: PATH.CERTIFICATES, label: 'Chứng chỉ' },
  { url: PATH.CONTACT, label: 'Liên hệ' },
];

/** Chỉ những trang này đọc trường tiêu đề lớn (H1). */
const PAGES_WITH_H1: string[] = [PATH.HOME, PATH.PROJECTS, PATH.CERTIFICATES];

export default function SeoManager() {
  const [url, setUrl] = useState<string>(PATH.HOME);
  const { data: projects = [] } = useQuery(projectQueries.admin());
  const { data: seo, isPending, error, refetch } = useQuery(seoQueries.byUrl(url));

  return (
    <>
      <AdminHeading
        title="SEO"
        description="Tiêu đề và mô tả hiện trên Google và khi chia sẻ link. Ô nào để trống thì trang dùng nội dung mặc định."
      />
      <Field id="page" label="Trang" className="mb-8 max-w-md">
        <Select id="page" value={url} onChange={(event) => setUrl(event.target.value)}>
          {PAGES.map((page) => (
            <option key={page.url} value={page.url}>
              {page.label}
            </option>
          ))}
          {projects.length > 0 ? (
            <optgroup label="Từng dự án">
              {projects.map((project) => (
                <option key={project.id} value={`${PATH.PROJECTS}/${project.slug}`}>
                  {project.title}
                </option>
              ))}
            </optgroup>
          ) : null}
        </Select>
      </Field>
      {isPending ? (
        <Skeleton className="h-96 max-w-2xl" />
      ) : error ? (
        <ErrorState message={error.message} onRetry={() => refetch()} />
      ) : (
        <SeoForm key={url} url={url} seo={seo} showH1={PAGES_WITH_H1.includes(url)} />
      )}
    </>
  );
}
