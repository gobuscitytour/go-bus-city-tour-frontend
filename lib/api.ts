import type { AreasPayload, Faq, Post, Review, Service, Settings, TripOption } from './types';

import fbSettings from '@/data/fallback/settings.json';
import fbServices from '@/data/fallback/services.json';
import fbTrips from '@/data/fallback/trip-options.json';
import fbFaqs from '@/data/fallback/faqs.json';
import fbAreas from '@/data/fallback/areas.json';
import fbReviews from '@/data/fallback/reviews.json';
import fbPosts from '@/data/fallback/posts.json';

/* All content reads go through this file. Server-side only (never shipped to the browser).
   Each request is cached by Next (ISR) for an hour and tagged, so the backend can call
   POST /api/revalidate {tags:[...]} after an admin edit to refresh the pages that use it.
   If the API is unreachable or errors (e.g. while building before the backend exists),
   the bundled copy of tools/seed in data/fallback/ is used instead, so the site always renders. */

const API_URL = (process.env.API_URL || 'http://localhost:4000/api/v1').replace(/\/+$/, '');
const REVALIDATE = 3600;
const TIMEOUT_MS = 6000;

export type CacheTag = 'settings' | 'services' | 'trip-options' | 'faqs' | 'areas' | 'reviews' | 'posts';
export const CACHE_TAGS: CacheTag[] = ['settings', 'services', 'trip-options', 'faqs', 'areas', 'reviews', 'posts'];

class NotFound extends Error {}
const warned = new Set<string>();

async function request<T>(path: string, tag: CacheTag): Promise<T> {
  const res = await fetch(API_URL + path, {
    next: { revalidate: REVALIDATE, tags: [tag] },
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (res.status === 404) throw new NotFound(path);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = (await res.json()) as { data: T };
  return json.data;
}

/** GET with fallback to the bundled seed copy. */
async function get<T>(path: string, tag: CacheTag, fallback: () => T): Promise<T> {
  try {
    return await request<T>(path, tag);
  } catch (err) {
    const why = err instanceof Error ? err.message : String(err);
    if (!warned.has(path)) {
      warned.add(path);
      console.warn(`[api] GET ${API_URL}${path} failed (${why}); using bundled fallback data.`);
    }
    return fallback();
  }
}

/* ---------- fallback helpers (mirror the API's public filters) ---------- */
const pub = <T extends { published?: boolean; order?: number }>(list: T[]) =>
  list.filter((x) => x.published !== false).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
const newest = (list: Post[]) =>
  list.filter((p) => p.published !== false).sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || ''));
const stripBody = ({ body: _body, ...rest }: Post): Post => rest;

/* ---------- public API ---------- */
export const getSettings = () => get<Settings>('/settings', 'settings', () => fbSettings as Settings);

export const getServices = (opts: { featured?: boolean } = {}) =>
  get<Service[]>(opts.featured ? '/services?featured=true' : '/services', 'services', () =>
    pub(fbServices as Service[]).filter((s) => !opts.featured || s.featured),
  );

/** One published service, or null when it does not exist. */
export async function getService(slug: string): Promise<Service | null> {
  const path = `/services/${encodeURIComponent(slug)}`;
  try {
    return await request<Service>(path, 'services');
  } catch (err) {
    if (err instanceof NotFound) return null;
    if (!warned.has(path)) {
      warned.add(path);
      console.warn(`[api] GET ${API_URL}${path} failed (${err instanceof Error ? err.message : err}); using bundled fallback data.`);
    }
    return pub(fbServices as Service[]).find((s) => s.slug === slug) ?? null;
  }
}

export const getTripOptions = () => get<TripOption[]>('/trip-options', 'trip-options', () => pub(fbTrips as TripOption[]));

export const getFaqs = (category?: string) =>
  get<Faq[]>(category ? `/faqs?category=${encodeURIComponent(category)}` : '/faqs', 'faqs', () =>
    pub(fbFaqs as Faq[]).filter((f) => !category || f.category === category),
  );

export const getAreas = () =>
  get<AreasPayload>('/areas', 'areas', () => ({
    areas: pub((fbAreas as AreasPayload).areas),
    counties: (fbAreas as AreasPayload).counties,
  }));

export const getReviews = () => get<Review[]>('/reviews', 'reviews', () => pub(fbReviews as Review[]));

/** Post list (newest first, without body). */
export const getPosts = (limit = 100) =>
  get<Post[]>(`/posts?page=1&limit=${limit}`, 'posts', () => newest(fbPosts as Post[]).slice(0, limit).map(stripBody));

/** One published post with body, or null when it does not exist. */
export async function getPost(slug: string): Promise<Post | null> {
  const path = `/posts/${encodeURIComponent(slug)}`;
  try {
    return await request<Post>(path, 'posts');
  } catch (err) {
    if (err instanceof NotFound) return null;
    if (!warned.has(path)) {
      warned.add(path);
      console.warn(`[api] GET ${API_URL}${path} failed (${err instanceof Error ? err.message : err}); using bundled fallback data.`);
    }
    return newest(fbPosts as Post[]).find((p) => p.slug === slug) ?? null;
  }
}
