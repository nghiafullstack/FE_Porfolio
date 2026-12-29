'use client';

import { useQuery } from '@tanstack/react-query';
import { TECH_CATEGORIES, techStackQueries } from '@/features/share/tech-stack/tech-stack.queries';

export default function TechStackSection() {
  const { data: techStacks = [] } = useQuery(techStackQueries.all());
  if (techStacks.length === 0) return null;

  const groups = TECH_CATEGORIES.map((category) => ({
    ...category,
    items: techStacks.filter((item) => item.category === category.value),
  })).filter((group) => group.items.length > 0);

  return (
    <section className="container py-20 sm:py-28">
      <h2 className="section-title">Công nghệ tôi dùng</h2>
      <dl className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <div key={group.value} className="border-t-2 border-foreground pt-4">
            <dt className="text-sm text-muted">{group.label}</dt>
            <dd className="mt-3">
              <ul className="space-y-2.5">
                {group.items.map((item) => (
                  <li key={item.id} className="flex items-center gap-3 text-lg font-medium">
                    {item.iconUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.iconUrl}
                        alt=""
                        loading="lazy"
                        className="h-6 w-6 object-contain"
                      />
                    ) : null}
                    {item.name}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
