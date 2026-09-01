import type { Metadata } from 'next';

import { ServicePageTemplate } from '@/components/service-page-template';
import { servicesBySlug } from '@/content/services';
import { pageMetadata } from '@/lib/seo';

const service = servicesBySlug['elektroinstalace'];

export const metadata: Metadata = pageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: '/elektroinstalace',
});

export default function ElektroinstalacePage() {
  return <ServicePageTemplate service={service} />;
}
