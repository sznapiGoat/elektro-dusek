import type { MetadataRoute } from 'next';

import { services } from '@/content/services';
import { BASE_URL } from '@/lib/seo';

/**
 * Service routes are derived from the content module, so a new service picks
 * itself up here (and in the nav and footer) without a second edit.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: { path: string; priority: number }[] = [
    { path: '/', priority: 1 },
    { path: '/cenik', priority: 0.7 },
    { path: '/o-nas', priority: 0.6 },
    { path: '/kontakt', priority: 0.8 },
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: route.path === '/' ? BASE_URL : `${BASE_URL}${route.path}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: route.priority,
    })),
    ...services.map((service) => ({
      url: `${BASE_URL}/${service.slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
  ];
}
