import type { Metadata } from 'next';
import { SITE, SITE_URL } from '@/common/constants';
import { seoService } from './seo.service';

interface Fallback {
  title: string;
  description: string;
  image?: string | null;
}

/** Ghép cấu hình SEO trong admin với giá trị dự phòng; API lỗi thì trang vẫn có metadata. */
export async function buildMetadata(pathname: string, fallback: Fallback): Promise<Metadata> {
  const seo = await seoService.getByUrl(pathname).catch(() => null);

  const title = seo?.title?.trim() || fallback.title;
  const description = seo?.description?.trim() || fallback.description;
  const image = seo?.ogImage?.trim() || fallback.image;
  const canonical = seo?.canonicalUrl?.trim() || `${SITE_URL}${pathname}`;

  return {
    title: { absolute: title },
    description,
    keywords: seo?.keywords?.trim() || undefined,
    alternates: { canonical },
    openGraph: {
      type: 'website',
      locale: 'vi_VN',
      siteName: SITE.name,
      title,
      description,
      url: canonical,
      images: image ? [{ url: image }] : undefined,
    },
    twitter: { card: image ? 'summary_large_image' : 'summary', title, description },
  };
}
