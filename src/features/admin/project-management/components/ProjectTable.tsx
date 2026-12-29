'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { ExternalLink, Pencil, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { PATH } from '@/common/constants';
import type { Project } from '@/common/interfaces';
import SmartImage from '@/components/shared/SmartImage';
import { EmptyState, ErrorState } from '@/components/shared/StateMessage';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import AdminHeading from '@/features/admin/shared/AdminHeading';
import ConfirmDelete from '@/features/admin/shared/ConfirmDelete';
import { projectQueries } from '@/features/share/project/project.queries';
import { useDeleteProject } from '@/features/share/project/use-project-mutations';

const addButton = (
  <Button asChild>
    <Link href={`${PATH.ADMIN_PROJECTS}/new`}>
      <Plus /> Thêm dự án
    </Link>
  </Button>
);

export default function ProjectTable() {
  const { data: projects, isPending, error, refetch } = useQuery(projectQueries.admin());
  const remove = useDeleteProject();

  const onDelete = (project: Project) =>
    remove.mutate(project.id, {
      onSuccess: () => toast.success(`Đã xoá "${project.title}"`),
      onError: (err) => toast.error(err.message),
    });

  return (
    <>
      <AdminHeading
        title="Dự án"
        description="Số thứ tự nhỏ đứng trước. Dự án đứng đầu được làm nổi bật ở trang chủ."
        action={projects?.length ? addButton : null}
      />
      {isPending ? (
        <Skeleton className="h-64" />
      ) : error ? (
        <ErrorState message={error.message} onRetry={() => refetch()} />
      ) : projects.length === 0 ? (
        <EmptyState
          title="Chưa có dự án nào"
          description="Thêm dự án đầu tiên để trang khách có nội dung."
          action={addButton}
        />
      ) : (
        <ul className="divide-y rounded-lg border bg-surface">
          {projects.map((project) => (
            <li key={project.id} className="flex flex-wrap items-center gap-x-5 gap-y-3 p-4">
              <div className="relative hidden aspect-[16/10] w-28 shrink-0 overflow-hidden rounded-md border sm:block">
                <SmartImage src={project.thumbnail} alt="" />
              </div>
              <div className="min-w-0 flex-1 basis-52">
                <p className="truncate font-medium">{project.title}</p>
                <p className="mt-1 truncate text-sm text-muted">
                  <span className={project.published ? 'text-success' : undefined}>
                    {project.published ? 'Đang hiện' : 'Bản nháp'}
                  </span>
                  {`, thứ tự ${project.sortOrder}, /${project.slug}`}
                </p>
              </div>
              <div className="flex">
                {project.published ? (
                  <Button asChild variant="ghost" size="icon">
                    <a
                      href={`${PATH.PROJECTS}/${project.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Xem ${project.title}`}
                    >
                      <ExternalLink />
                    </a>
                  </Button>
                ) : null}
                <Button asChild variant="ghost" size="icon">
                  <Link
                    href={`${PATH.ADMIN_PROJECTS}/${project.id}`}
                    aria-label={`Sửa ${project.title}`}
                  >
                    <Pencil />
                  </Link>
                </Button>
                <ConfirmDelete
                  title={`Xoá "${project.title}"?`}
                  description="Dự án và danh sách ảnh của nó sẽ bị xoá khỏi cơ sở dữ liệu, không khôi phục được."
                  onConfirm={() => onDelete(project)}
                  trigger={
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={remove.isPending}
                      aria-label={`Xoá ${project.title}`}
                    >
                      <Trash2 />
                    </Button>
                  }
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
