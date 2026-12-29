import type { MetadataRoute } from 'next';
import { PATH, SITE_URL } from '@/common/constants';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: PATH.ADMIN },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
