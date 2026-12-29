import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProjectEditor from '@/features/admin/project-management/components/ProjectEditor';

export const metadata: Metadata = { title: 'Sửa dự án' };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) notFound();
  return <ProjectEditor id={id} />;
}
