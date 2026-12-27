import type { MetadataRoute } from 'next';
import { getPosts, getServices } from '@/lib/api';
import { SITE_URL, isoDay } from '@/lib/site';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, posts] = await Promise.all([getServices(), getPosts()]);
  const latest = posts.reduce((d, p) => (isoDay(p.publishedAt) > d ? isoDay(p.publishedAt) : d), '');
  const lastModified = latest || undefined;
  const page = (path: string, priority: number, changeFrequency: 'weekly' | 'monthly') => ({
    url: SITE_URL + path,
    lastModified,
    changeFrequency,
    priority,
  });
  return [
    page('/', 1.0, 'weekly'),
    page('/services', 0.9, 'monthly'),
    page('/pricing', 0.9, 'monthly'),
    page('/contact', 0.7, 'monthly'),
    page('/about', 0.7, 'monthly'),
    page('/blog', 0.8, 'weekly'),
    ...services.map((s) => ({ ...page(`/services/${s.slug}`, 0.8, 'monthly'), lastModified: isoDay(s.updatedAt || '') || lastModified })),
    ...posts.map((p) => ({ ...page(`/blog/${p.slug}`, 0.7, 'monthly'), lastModified: isoDay(p.updatedAt || p.publishedAt) })),
  ];
}
