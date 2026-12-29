import type { Metadata } from 'next';
import ProjectForm from '@/features/admin/project-management/components/ProjectForm';

export const metadata: Metadata = { title: 'Thêm dự án' };

export default function Page() {
  return <ProjectForm />;
}
