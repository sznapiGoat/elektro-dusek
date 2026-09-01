import { ImageResponse } from 'next/og';

import { site } from '@/lib/site';

export const runtime = 'edge';
export const alt = 'Elektro Dušek — elektroinstalace a revize, Znojmo a okolí';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/**
 * Shared social card for every route (Next applies this file convention to
 * nested segments too). Uses the site's own palette and the light-line motif
 * rather than a screenshot, so it stays legible at thumbnail size.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#F6F2EA',
          padding: '72px 80px',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontFamily: 'monospace',
            fontSize: 22,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: '#565D66',
          }}
        >
          Znojmo · Rodinná firma
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontSize: 92,
              fontWeight: 700,
              letterSpacing: '-0.03em',
              color: '#16191D',
            }}
          >
            Elektro
            <span style={{ color: '#BE3A22', marginLeft: 24 }}>Dušek</span>
          </div>

          {/* The light line, flattened for static rendering */}
          <div
            style={{
              display: 'flex',
              height: 3,
              width: 420,
              marginTop: 40,
              marginBottom: 40,
              background: 'linear-gradient(to right, #E9A23B, rgba(233,162,59,0))',
            }}
          />

          <div
            style={{
              display: 'flex',
              fontSize: 34,
              lineHeight: 1.35,
              color: '#565D66',
              maxWidth: 900,
            }}
          >
            Elektroinstalace · Revize elektro · Revize spotřebičů
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            fontSize: 28,
            color: '#16191D',
          }}
        >
          <span>{site.phone}</span>
          <span style={{ color: '#565D66' }}>
            Znojmo a okolí do {site.serviceRadiusKm} km
          </span>
        </div>
      </div>
    ),
    size,
  );
}
