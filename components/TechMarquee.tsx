'use client';

import { TechStackResponse } from '@/type/techstack';
import { Skeleton } from '@/components/ui/skeleton';

function TechChip({ tech }: { tech: TechStackResponse }) {
  return (
    <li className="flex shrink-0 items-center gap-3 rounded-xl border border-border bg-card px-5 py-3 shadow-soft">
      {tech.iconUrl ? (
        // Icon từ CDN đủ loại kích thước nên dùng thẻ img cho gọn, đã cố định khung 20px
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={tech.iconUrl}
          alt=""
          aria-hidden
          width={20}
          height={20}
          loading="lazy"
          className="h-5 w-5 object-contain"
        />
      ) : null}
      <div className="flex flex-col">
        <span className="text-sm font-medium leading-tight">{tech.name}</span>
        {tech.proficiency ? (
          <span className="text-[11px] text-muted-foreground">{tech.proficiency}</span>
        ) : null}
      </div>
    </li>
  );
}

export default function TechMarquee({
  items,
  isLoading,
}: {
  items: TechStackResponse[];
  isLoading?: boolean;
}) {
  if (isLoading) {
    return (
      <div className="flex gap-4 overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-[62px] w-44 shrink-0 rounded-xl" />
        ))}
      </div>
    );
  }

  if (!items.length) return null;

  return (
    <div className="mask-fade-x relative overflow-hidden pause-on-hover">
      {/* Hai danh sách giống hệt nhau, mỗi bản có pr-4 bằng đúng gap
          để khi dịch -50% điểm nối trùng khít, không bị giật */}
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 gap-4 pr-4" aria-hidden={copy === 1}>
            {items.map((tech) => (
              <TechChip key={`${copy}-${tech.id}`} tech={tech} />
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
