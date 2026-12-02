import type { Metadata } from 'next';

import { ServicePageTemplate } from '@/components/service-page-template';
import { servicesBySlug } from '@/content/services';
import { pageMetadata } from '@/lib/seo';

const service = servicesBySlug['revize-elektro'];

export const metadata: Metadata = pageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: '/revize-elektro',
});

export default function RevizeElektroPage() {
  return (
    <ServicePageTemplate
      service={service}
    />
  );
}
