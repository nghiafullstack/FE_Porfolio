import Link from 'next/link';
import { PATH } from '@/common/constants';
import type { Project } from '@/common/interfaces';
import { cn } from '@/lib/utils';
import SmartImage from './SmartImage';

export default function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  return (
    <article
      className={cn(
        'group relative',
        featured && 'md:col-span-2 lg:grid lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-10'
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-lg border bg-surface">
        <SmartImage
          src={project.thumbnail}
          alt={project.title}
          priority={featured}
          className="transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <div className={cn('mt-5', featured && 'lg:mt-0')}>
        <h3 className={cn('text-2xl leading-snug', featured && 'lg:text-4xl')}>
          <Link
            href={`${PATH.PROJECTS}/${project.slug}`}
            // Lớp phủ giúp cả thẻ bấm được mà trình đọc màn hình chỉ đọc một link
            className="decoration-primary decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 leading-relaxed text-muted">{project.shortDescription}</p>
        {project.techStacks.length > 0 ? (
          <p className="mt-3 text-sm text-muted">
            {project.techStacks.map((tech) => tech.name).join(', ')}
          </p>
        ) : null}
      </div>
    </article>
  );
}
