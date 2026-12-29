import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import { PATH, SITE } from '@/common/constants';
import { makeQueryClient } from '@/common/providers/query-client';
import { certificateQueries } from '@/features/share/certificate/certificate.queries';
import { buildMetadata } from '@/features/share/seo/build-metadata';
import { seoQueries } from '@/features/share/seo/seo.queries';
import CertificateList from './components/CertificateList';

export const revalidate = 60;

export const generateMetadata = () =>
  buildMetadata(PATH.CERTIFICATES, {
    title: `Chứng chỉ | ${SITE.name}`,
    description: `Bằng cấp và chứng chỉ chuyên môn của ${SITE.name}.`,
  });

export default async function CertificatesPage() {
  const queryClient = makeQueryClient();
  await Promise.all([
    queryClient.prefetchQuery(certificateQueries.all()),
    queryClient.prefetchQuery(seoQueries.byUrl(PATH.CERTIFICATES)),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <CertificateList />
    </HydrationBoundary>
  );
}
