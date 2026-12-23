import { revalidateTag } from 'next/cache';
import { timingSafeEqual } from 'node:crypto';
import { CACHE_TAGS, type CacheTag } from '@/lib/api';

/* On-demand revalidation, called by the backend after every admin content change:
   POST /api/revalidate  header x-revalidate-secret: <REVALIDATE_SECRET>  body {"tags":["services"]}
   Marks every cached fetch with those tags as expired, so the next visit to a page that uses
   them re-renders with fresh API data. */

export const dynamic = 'force-dynamic';

function sameSecret(given: string | null, expected: string) {
  if (!given || !expected) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET || '';
  if (!sameSecret(request.headers.get('x-revalidate-secret'), secret)) {
    return Response.json({ error: { code: 'unauthorized', message: 'Invalid or missing x-revalidate-secret' } }, { status: 401 });
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: { code: 'bad_request', message: 'Body must be JSON: {"tags": [...]}' } }, { status: 400 });
  }
  const raw = (body as { tags?: unknown })?.tags;
  const list = Array.isArray(raw) ? raw : typeof raw === 'string' ? [raw] : [];
  const tags = list.filter((t): t is CacheTag => typeof t === 'string' && (CACHE_TAGS as string[]).includes(t));
  const ignored = list.filter((t) => !tags.includes(t as CacheTag));
  if (!tags.length) {
    return Response.json({ error: { code: 'bad_request', message: `No known tags. Use: ${CACHE_TAGS.join(', ')}`, details: { ignored } } }, { status: 400 });
  }
  // expire: 0 -> the next request renders fresh data instead of serving the stale page once more.
  for (const tag of tags) revalidateTag(tag, { expire: 0 });
  return Response.json({ data: { revalidated: tags, ignored, now: Date.now() } });
}
