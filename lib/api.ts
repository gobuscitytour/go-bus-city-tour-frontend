import type { Agent, AreasPayload, Faq, Post, Pricing, Review, Service, Settings, TripOption } from './types';

import defaultSettings from '@/data/default-settings.json';

/* All content reads go through this file. Server-side only (never shipped to the browser).
   Each request is cached by Next (ISR) for an hour and tagged, so the backend can call
   POST /api/revalidate {tags:[...]} after an admin edit to refresh the pages that use it.

   MongoDB (through the API) is the ONLY source of content; no copy of it is kept in this app.
   When the API cannot be reached:
   - API_URL is a real address: the error is passed on. A live page keeps its last good version and a
     build stops, so a backend outage can never publish an empty site.
   - API_URL is missing or localhost (backend not deployed yet, or local work): lists are empty and
     their sections stay hidden. Only the contact details in data/default-settings.json are shown. */

const API_URL = (process.env.API_URL || 'http://localhost:4000/api/v1').replace(/\/+$/, '');
const NO_BACKEND_YET = /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])([:/]|$)/i.test(API_URL);
const REVALIDATE = 3600;
// Builds wait longer: a sleeping backend may need a moment to start.
const TIMEOUT_MS = process.env.NEXT_PHASE === 'phase-production-build' && !NO_BACKEND_YET ? 25000 : 6000;

export type CacheTag = 'settings' | 'services' | 'trip-options' | 'faqs' | 'areas' | 'reviews' | 'posts' | 'pricing' | 'agent';
export const CACHE_TAGS: CacheTag[] = ['settings', 'services', 'trip-options', 'faqs', 'areas', 'reviews', 'posts', 'pricing', 'agent'];

class NotFound extends Error {}
const warned = new Set<string>();

async function request<T>(path: string, tag: CacheTag): Promise<T> {
  const res = await fetch(API_URL + path, {
    // Local work (next dev): always fresh, so an admin edit shows on the next refresh
    ...(process.env.NODE_ENV === 'development' ? { cache: 'no-store' as const } : { next: { revalidate: REVALIDATE, tags: [tag] } }),
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (res.status === 404) throw new NotFound(path);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = (await res.json()) as { data: T };
  return json.data;
}

/** GET a list. `empty` is returned only while no backend is deployed (see above). */
async function get<T>(path: string, tag: CacheTag, empty: T): Promise<T> {
  try {
    return await request<T>(path, tag);
  } catch (err) {
    const why = err instanceof Error ? err.message : String(err);
    if (!NO_BACKEND_YET) throw new Error(`[api] GET ${API_URL}${path} failed: ${why}`);
    if (!warned.has(path)) {
      warned.add(path);
      console.warn(`[api] GET ${API_URL}${path} failed (${why}); this content is left out of the page.`);
    }
    return empty;
  }
}

/** GET one document, or null when it does not exist. */
async function getOne<T>(path: string, tag: CacheTag): Promise<T | null> {
  try {
    return await request<T>(path, tag);
  } catch (err) {
    if (err instanceof NotFound || NO_BACKEND_YET) return null;
    throw err;
  }
}

/* ---------- public API ---------- */
export const getSettings = () => get<Settings>('/settings', 'settings', defaultSettings as Settings);

export const getServices = () => get<Service[]>('/services', 'services', []);

/** One published service, or null when it does not exist. */
export const getService = (slug: string) => getOne<Service>(`/services/${encodeURIComponent(slug)}`, 'services');

export const getTripOptions = () => get<TripOption[]>('/trip-options', 'trip-options', []);

export const getFaqs = (category?: string) =>
  get<Faq[]>(category ? `/faqs?category=${encodeURIComponent(category)}` : '/faqs', 'faqs', []);

export const getAreas = () => get<AreasPayload>('/areas', 'areas', { areas: [], counties: [] });

export const getReviews = () => get<Review[]>('/reviews', 'reviews', []);

/** Chat agent, or null when the backend does not have it yet. */
export const getAgent = () => getOne<Agent>('/agent', 'agent');
export const getPricing = () => get<Pricing[]>('/pricing', 'pricing', []);

/** Post list (newest first, without body). */
export const getPosts = (limit = 100) => get<Post[]>(`/posts?page=1&limit=${limit}`, 'posts', []);

/** One published post with body, or null when it does not exist. */
export const getPost = (slug: string) => getOne<Post>(`/posts/${encodeURIComponent(slug)}`, 'posts');
