import type { MetadataRoute } from 'next';
import { getPosts, getPricing, getServices, getSettings } from '@/lib/api';
import { SITE_URL, isoDay } from '@/lib/site';

export const revalidate = 3600;

/** Newest real change date of some documents, or undefined. */
const newest = (docs: { updatedAt?: string }[]) => docs.map((d) => isoDay(d.updatedAt || '')).sort().pop() || undefined;

/* Every published page, straight from the database: a service or post added, hidden or removed in the admin
   changes here by itself. `lastModified` is always a real date (Google ignores sitemaps with made-up ones). */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, posts, pricing, settings] = await Promise.all([getServices(), getPosts(), getPricing(), getSettings()]);
  const page = (path: string, lastModified?: string) => ({ url: SITE_URL + path, ...(lastModified ? { lastModified } : {}) });
  return [
    page('/', newest([settings, ...services])),
    page('/services', newest(services)),
    page('/pricing', newest([settings, ...pricing])),
    page('/about', newest([settings])),
    page('/contact', newest([settings])),
    page('/blog', newest(posts)),
    ...services.map((s) => page(`/services/${s.slug}`, newest([s]))),
    ...posts.map((p) => page(`/blog/${p.slug}`, isoDay(p.updatedAt || p.publishedAt))),
  ];
}
