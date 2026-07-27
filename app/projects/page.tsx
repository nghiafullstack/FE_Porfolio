'use client';

import { useMemo, useState } from 'react';
import { FolderSearch, Search, X } from 'lucide-react';
import ProjectCard from '@/components/ProjectCard';
import Reveal from '@/components/Reveal';
import EmptyState from '@/components/EmptyState';
import ErrorState from '@/components/ErrorState';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { useProjects, useSeo } from '@/hooks/queries';
import { cn } from '@/lib/utils';

const ALL = 'Tất cả';

export default function ProjectsPage() {
  const { data: seo } = useSeo('/projects');
  const { data: projects = [], isLoading, isError, refetch, isFetching } = useProjects();

  const [activeTech, setActiveTech] = useState(ALL);
  const [keyword, setKeyword] = useState('');

  // Bộ lọc lấy thẳng từ tech stack của dự án nên luôn khớp dữ liệu thật
  const techFilters = useMemo(() => {
    const counter = new Map<string, number>();
    projects.forEach((project) => {
      project.techStacks?.forEach((tech) => {
        counter.set(tech.name, (counter.get(tech.name) ?? 0) + 1);
      });
    });
    return [
      ALL,
      ...Array.from(counter.entries())
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .slice(0, 8)
        .map(([name]) => name),
    ];
  }, [projects]);

  const filtered = useMemo(() => {
    const search = keyword.trim().toLowerCase();
    return projects.filter((project) => {
      const matchTech =
        activeTech === ALL || project.techStacks?.some((tech) => tech.name === activeTech);
      const matchKeyword =
        !search ||
        project.title?.toLowerCase().includes(search) ||
        project.shortDescription?.toLowerCase().includes(search);
      return matchTech && matchKeyword;
    });
  }, [projects, activeTech, keyword]);

  return (
    <div className="px-5 pb-24 pt-28 sm:px-8 md:pt-36">
      <div className="container-page">
        <header className="max-w-3xl">
          <span className="eyebrow">Dự án</span>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            {seo?.h1Override?.trim() || 'Sản phẩm tôi đã xây dựng'}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            {seo?.description?.trim() ||
              'Từ ý tưởng đến sản phẩm chạy thật. Mỗi dự án ở đây đều kèm mô tả bài toán, cách giải quyết và công nghệ đã dùng.'}
          </p>
        </header>

        {/* BỘ LỌC */}
        <div className="mt-12 flex flex-col gap-4 border-y border-border py-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {techFilters.map((tech) => (
              <button
                key={tech}
                type="button"
                onClick={() => setActiveTech(tech)}
                aria-pressed={activeTech === tech}
                className={cn(
                  'rounded-full border px-4 py-1.5 text-sm font-medium transition-colors',
                  activeTech === tech
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-border bg-card text-muted-foreground hover:text-foreground',
                )}
              >
                {tech}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              placeholder="Tìm theo tên dự án..."
              aria-label="Tìm kiếm dự án"
              className="h-11 rounded-full pl-10 pr-10"
            />
            {keyword ? (
              <button
                type="button"
                onClick={() => setKeyword('')}
                aria-label="Xoá từ khoá"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>
        </div>

        <p className="mt-5 text-sm text-muted-foreground">
          {isLoading ? 'Đang tải dự án...' : `${filtered.length} dự án`}
        </p>

        {/* DANH SÁCH */}
        <div className="mt-6">
          {isError ? (
            <ErrorState onRetry={() => refetch()} isRetrying={isFetching} />
          ) : isLoading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <Skeleton key={index} className="h-[420px] rounded-2xl" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <EmptyState
              icon={<FolderSearch className="h-6 w-6" />}
              title="Chưa có dự án phù hợp"
              description="Thử bỏ bớt bộ lọc hoặc tìm với từ khoá khác nhé."
            />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((project, index) => (
                <Reveal key={project.id} delay={(index % 3) * 80}>
                  <ProjectCard project={project} priority={index < 3} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
