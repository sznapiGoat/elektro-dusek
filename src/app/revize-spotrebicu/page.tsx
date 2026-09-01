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
      note="[PLACEHOLDER — ověřit s klientem] Doplnit konkrétní lhůty kontrol podle skupin spotřebičů a rozsah osvědčení technika, který revize spotřebičů provádí."
    />
  );
}
