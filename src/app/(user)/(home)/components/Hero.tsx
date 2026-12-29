'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { PATH, SITE } from '@/common/constants';
import SmartImage from '@/components/shared/SmartImage';
import { Button } from '@/components/ui/button';
import { profileQueries } from '@/features/share/profile/profile.queries';
import { seoQueries } from '@/features/share/seo/seo.queries';
import LayerDiagram from './LayerDiagram';

// Dấu cách không ngắt (\u00a0) giữ các từ ghép nằm trên cùng một dòng
const DEFAULT_TITLE = 'Tôi làm web trọn\u00a0vẹn, từ\u00a0dữ\u00a0liệu đến giao\u00a0diện.';

export default function Hero() {
  const { data: seo } = useQuery(seoQueries.byUrl('/'));
  const { data: profile } = useQuery(profileQueries.detail());

  return (
    <section className="bg-night text-white">
      <div className="container grid items-center gap-12 pb-16 pt-28 sm:pb-24 lg:min-h-[min(100svh,820px)] lg:grid-cols-[1.15fr_.85fr] lg:pt-24">
        <div>
          <h1 className="text-[2.6rem] leading-[1.16] sm:text-6xl xl:text-[4.25rem]">
            {seo?.h1Override?.trim() || DEFAULT_TITLE}
          </h1>
          <p className="mt-7 max-w-[52ch] text-lg leading-relaxed text-white/75">
            Tôi là {SITE.name}, Tech Lead tại Rencity. Ngoài công việc chính, tôi nhận một số dự án
            trọn gói: API, cơ sở dữ liệu, giao diện và đưa lên máy chủ.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button asChild size="lg" variant="ice">
              <Link href={PATH.CONTACT}>Trao đổi dự án</Link>
            </Button>
            <Link
              href={PATH.PROJECTS}
              className="font-medium underline decoration-white/35 underline-offset-8 hover:decoration-white"
            >
              Xem dự án đã làm
            </Link>
          </div>
        </div>

        {profile?.portraitUrl ? (
          <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-lg lg:ml-auto">
            <SmartImage src={profile.portraitUrl} alt={`Ảnh chân dung ${SITE.name}`} priority />
          </div>
        ) : (
          <div className="mx-auto w-full max-w-lg">
            <LayerDiagram />
          </div>
        )}
      </div>
    </section>
  );
}
