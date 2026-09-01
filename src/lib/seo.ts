import type { Metadata } from 'next';

import { site, serviceAreas } from '@/lib/site';

export const BASE_URL = site.url;

type PageMetaInput = {
  title: string;
  description: string;
  /* Route path with a leading slash, e.g. "/revize-elektro". "/" for home. */
  path: string;
  /**
   * Optional override. When omitted the route inherits the generated card
   * from app/opengraph-image.tsx via Next's file convention.
   */
  image?: string;
};

/**
 * Builds a complete, unique metadata block for a route: title, description,
 * canonical and Open Graph. Every page goes through this so nothing ships
 * with an inherited or duplicated title.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: PageMetaInput): Metadata {
  const url = path === '/' ? BASE_URL : `${BASE_URL}${path}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'cs_CZ',
      siteName: site.name,
      title,
      description,
      url,
      ...(image
        ? { images: [{ url: image, width: 1200, height: 630, alt: title }] }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

/* ---------------------------------------------------------------- JSON-LD */

const ORG_ID = `${BASE_URL}/#business`;

/**
 * Electrician (a LocalBusiness subtype) for the homepage. Service area is
 * expressed both as a GeoCircle with the real 50 km radius and as an explicit
 * list of towns, since search engines resolve named places more reliably.
 */
export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Electrician',
    '@id': ORG_ID,
    name: site.name,
    description: site.description,
    url: BASE_URL,
    email: site.email,
    telephone: site.phone,
    image: `${BASE_URL}/opengraph-image`,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.city,
      addressRegion: site.region,
      addressCountry: site.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    areaServed: [
      {
        '@type': 'GeoCircle',
        geoMidpoint: {
          '@type': 'GeoCoordinates',
          latitude: site.geo.lat,
          longitude: site.geo.lng,
        },
        geoRadius: site.serviceRadiusKm * 1000,
      },
      ...serviceAreas.map((name) => ({ '@type': 'City' as const, name })),
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Služby',
      itemListElement: [
        'Elektroinstalace',
        'Revize elektroinstalace',
        'Revize elektrických spotřebičů',
        'Poradenství v oboru elektro',
      ].map((name) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name },
      })),
    },
  };
}

export function serviceSchema(input: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: input.name,
    description: input.description,
    url: `${BASE_URL}${input.path}`,
    serviceType: input.name,
    provider: { '@id': ORG_ID },
    areaServed: serviceAreas.map((name) => ({ '@type': 'City', name })),
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${BASE_URL}${item.path === '/' ? '' : item.path}`,
    })),
  };
}
