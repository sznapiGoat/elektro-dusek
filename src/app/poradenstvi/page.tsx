import type { Metadata } from 'next';

import { ServicePageTemplate } from '@/components/service-page-template';
import { servicesBySlug } from '@/content/services';
import { pageMetadata } from '@/lib/seo';

const service = servicesBySlug['poradenstvi'];

export const metadata: Metadata = pageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: '/poradenstvi',
});

export default function PoradenstviPage() {
  return <ServicePageTemplate service={service} />;
}
