import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import { SITE } from '@/common/constants';
import { makeQueryClient } from '@/common/providers/query-client';
import { certificateQueries } from '@/features/share/certificate/certificate.queries';
import { profileQueries } from '@/features/share/profile/profile.queries';
import { projectQueries } from '@/features/share/project/project.queries';
import { buildMetadata } from '@/features/share/seo/build-metadata';
import { seoQueries } from '@/features/share/seo/seo.queries';
import { techStackQueries } from '@/features/share/tech-stack/tech-stack.queries';
import AboutSection from './components/AboutSection';
import CertificateSection from './components/CertificateSection';
import ExperienceSection from './components/ExperienceSection';
import Hero from './components/Hero';
import ProjectSection from './components/ProjectSection';
import TechStackSection from './components/TechStackSection';

export const revalidate = 60;

export const generateMetadata = () =>
  buildMetadata('/', {
    title: `${SITE.name} | ${SITE.role}`,
    description:
      'Fullstack Developer tại Hà Nội. Tôi xây dựng sản phẩm web từ kiến trúc backend đến giao diện, tập trung vào hiệu năng và trải nghiệm người dùng.',
  });

export default async function HomePage() {
  const queryClient = makeQueryClient();
  // prefetchQuery không ném lỗi: API sập thì trình duyệt tự gọi lại sau
  await Promise.all([
    queryClient.prefetchQuery(projectQueries.published()),
    queryClient.prefetchQuery(certificateQueries.all()),
    queryClient.prefetchQuery(techStackQueries.all()),
    queryClient.prefetchQuery(profileQueries.detail()),
    queryClient.prefetchQuery(seoQueries.byUrl('/')),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Hero />
      <ProjectSection />
      <AboutSection />
      <ExperienceSection />
      <TechStackSection />
      <CertificateSection />
    </HydrationBoundary>
  );
}
