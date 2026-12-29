'use client';

import { useQuery } from '@tanstack/react-query';
import { ErrorState } from '@/components/shared/StateMessage';
import { Skeleton } from '@/components/ui/skeleton';
import { projectQueries } from '@/features/share/project/project.queries';
import ProjectForm from './ProjectForm';

/** Tải xong dữ liệu mới dựng form, nên form luôn có giá trị ban đầu đúng. */
export default function ProjectEditor({ id }: { id: number }) {
  const { data, error, refetch } = useQuery({
    ...projectQueries.byId(id),
    // Luôn lấy bản mới nhất khi mở form, tránh ghi đè bằng dữ liệu cũ trong cache
    staleTime: 0,
    gcTime: 0,
  });

  if (error) return <ErrorState message={error.message} onRetry={() => refetch()} />;
  if (!data) return <Skeleton className="h-96" />;
  return <ProjectForm key={data.id} project={data} />;
}
