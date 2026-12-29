import type { Metadata } from 'next';
import ProjectTable from '@/features/admin/project-management/components/ProjectTable';

export const metadata: Metadata = { title: 'Dự án' };

export default function Page() {
  return <ProjectTable />;
}
