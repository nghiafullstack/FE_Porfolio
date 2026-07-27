'use client';

import Link from 'next/link';
import { ArrowUpRight, Github, Globe } from 'lucide-react';
import SmartImage from '@/components/SmartImage';
import { ProjectResponse } from '@/type/project';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  project: ProjectResponse;
  priority?: boolean;
  className?: string;
}

export default function ProjectCard({ project, priority, className }: ProjectCardProps) {
  const techs = project.techStacks ?? [];

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft',
        'transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lift',
        className,
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <SmartImage
          src={project.thumbnail}
          alt={project.title}
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold leading-snug">
            {/* Link phủ toàn card, các nút bên dưới nằm trên nhờ z-10 */}
            <Link
              href={`/projects/${project.slug}`}
              className="after:absolute after:inset-0 after:content-[''] group-hover:text-primary"
            >
              {project.title}
            </Link>
          </h3>
          <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {project.shortDescription}
          </p>
        </div>

        {techs.length > 0 ? (
          <ul className="flex flex-wrap gap-1.5">
            {techs.slice(0, 4).map((tech) => (
              <li
                key={tech.id}
                className="rounded-md bg-muted px-2 py-1 text-[11px] font-medium text-muted-foreground"
              >
                {tech.name}
              </li>
            ))}
            {techs.length > 4 ? (
              <li className="rounded-md bg-muted px-2 py-1 text-[11px] font-medium text-muted-foreground">
                +{techs.length - 4}
              </li>
            ) : null}
          </ul>
        ) : null}

        <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
            Xem chi tiết
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>

          <div className="relative z-10 flex items-center gap-1">
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Mở bản demo của ${project.title}`}
                className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <Globe className="h-4 w-4" />
              </a>
            ) : null}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Mở mã nguồn của ${project.title}`}
                className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <Github className="h-4 w-4" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
