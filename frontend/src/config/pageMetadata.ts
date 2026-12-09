import type { Metadata } from 'next';
import { firm } from '@/data/firm';
import { SITE_URL } from '@/config/site';

export function withPageOpenGraph(path: string, metadata: Metadata): Metadata {
  const title = typeof metadata.title === 'string'
    ? metadata.title
    : `${firm.name} — ${firm.tagline}`;
  const description = typeof metadata.description === 'string'
    ? metadata.description
    : firm.description;

  return {
    ...metadata,
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: firm.name,
      title,
      description,
      images: [{
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: `${firm.name} — ${firm.tagline}`,
      }],
      ...metadata.openGraph,
      url: new URL(path, SITE_URL),
    },
  };
}
