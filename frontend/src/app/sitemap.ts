import { MetadataRoute } from 'next';
import { practiceAreas } from '@/data/practiceAreas';
import { lawyers } from '@/data/lawyers';
import { SITE_URL } from '@/config/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    '', '/about', '/practice-areas', '/team',
    '/insights', '/publications', '/consultation',
    '/careers', '/disclaimer', '/privacy-policy', '/terms', '/terms-of-use',
  ];

  const practiceAreaPages = practiceAreas.map(pa => `/practice-areas/${pa.slug}`);
  const teamPages = lawyers.map(l => `/team/${l.slug}`);
  const allPages = [...staticPages, ...practiceAreaPages, ...teamPages];

  return allPages.map(path => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : path.includes('/') && path.split('/').length > 2 ? 0.6 : 0.8,
  }));
}
