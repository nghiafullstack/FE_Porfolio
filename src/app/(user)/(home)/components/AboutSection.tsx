'use client';

import { useQuery } from '@tanstack/react-query';
import { SITE } from '@/common/constants';
import SmartImage from '@/components/shared/SmartImage';
import { profileQueries } from '@/features/share/profile/profile.queries';
import { cn } from '@/lib/utils';

interface Fact {
  label: string;
  value?: string;
  links?: { text: string; href: string }[];
}

const FACTS: Fact[] = [
  { label: 'Hiện tại', value: 'Tech Lead tại Rencity' },
  { label: 'Nơi ở', value: SITE.location },
  { label: 'Email', links: [{ text: SITE.email, href: `mailto:${SITE.email}` }] },
  { label: 'Điện thoại', links: [{ text: SITE.phone, href: `tel:${SITE.phoneHref}` }] },
  {
    label: 'Mạng xã hội',
    links: [
      { text: 'GitHub', href: SITE.github },
      { text: 'LinkedIn', href: SITE.linkedin },
      { text: 'Facebook', href: SITE.facebook },
      { text: 'Zalo', href: SITE.zalo },
    ],
  },
];

export default function AboutSection() {
  const { data: profile } = useQuery(profileQueries.detail());
  const portraitUrl = profile?.portraitUrl;

  return (
    <section className="border-t">
      <div
        className={cn(
          'container grid items-center gap-12 py-20 sm:py-28',
          portraitUrl && 'lg:grid-cols-[1.15fr_.85fr] lg:gap-20'
        )}
      >
        <div className={cn(!portraitUrl && 'max-w-3xl')}>
          <h2 className="section-title">Về tôi</h2>
          <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-muted">
            Tôi bắt đầu từ kỹ thuật hạ tầng rồi chuyển sang viết phần mềm. Vì vậy khi thiết kế hệ
            thống, tôi luôn nghĩ tới lúc vận hành: dễ triển khai, dễ theo dõi, dễ mở rộng.
          </p>
          <dl className="mt-10 divide-y border-y">
            {FACTS.map(({ label, value, links }) => (
              <div key={label} className="grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="text-muted">{label}</dt>
                <dd className="flex flex-wrap gap-x-5 gap-y-2 font-medium">
                  {value}
                  {links?.map(({ text, href }) => (
                    <a
                      key={text}
                      href={href}
                      className="text-link"
                      {...(href.startsWith('https:') && {
                        target: '_blank',
                        rel: 'noopener noreferrer',
                      })}
                    >
                      {text}
                    </a>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {portraitUrl ? (
          <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-lg lg:ml-auto">
            <SmartImage src={portraitUrl} alt={`Ảnh chân dung ${SITE.name}`} />
          </div>
        ) : null}
      </div>
    </section>
  );
}
