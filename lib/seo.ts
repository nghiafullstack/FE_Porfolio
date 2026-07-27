import type { Metadata } from 'next';
import seoService from '@/service/seoService';
import { SITE, SITE_URL } from './config';
import { absoluteUrl } from './utils';

interface SeoFallback {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
}

/**
 * Ghép metadata từ bảng SEO trong dashboard với giá trị dự phòng của từng trang.
 * API lỗi hay chưa cấu hình đường dẫn thì trang vẫn có metadata hợp lệ.
 */
export async function buildMetadata(pathname: string, fallback: SeoFallback): Promise<Metadata> {
  const seo = await seoService.getSeoByUrl(pathname).catch(() => null);

  const title = seo?.title?.trim() || fallback.title;
  const description = seo?.description?.trim() || fallback.description;
  const image = seo?.ogImage?.trim() || fallback.image;
  const canonical = seo?.canonicalUrl?.trim() || absoluteUrl(pathname, SITE_URL);

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords: seo?.keywords?.trim() || fallback.keywords,
    authors: [{ name: SITE.name, url: SITE_URL }],
    creator: SITE.name,
    alternates: { canonical },
    robots: { index: true, follow: true },
    openGraph: {
      type: 'website',
      locale: 'vi_VN',
      siteName: `${SITE.name} · ${SITE.role}`,
      title,
      description,
      url: canonical,
      ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: title }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}
