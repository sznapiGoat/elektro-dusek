import type { Metadata } from 'next';

import { ServicePageTemplate } from '@/components/service-page-template';
import { servicesBySlug } from '@/content/services';
import { pageMetadata } from '@/lib/seo';

const service = servicesBySlug['revize-spotrebicu'];

export const metadata: Metadata = pageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: '/revize-spotrebicu',
});

export default function RevizeSpotrebicuPage() {
  return (
    <ServicePageTemplate
      service={service}
    />
  );
}
