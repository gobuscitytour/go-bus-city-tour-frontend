/* Small shared helpers: URLs, page anchors, titles, formatting. Safe for server components. */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '');
/** Browser-facing API base, used by the forms (POST /quotes, /contact). */
export const PUBLIC_API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1').replace(/\/+$/, '');

export const SITE_NAME = 'Go Bus City Travel';
export const DEFAULT_OG_IMAGE =
  'https://images.unsplash.com/photo-1742234574058-56ed4c02fc35?auto=format&fit=crop&w=1200&q=80&h=630';

/** Same rule as tools/build_pages.py: short titles get the full brand, long ones "GoBus". */
export const fullTitle = (title: string) => (title.length <= 39 ? `${title} | ${SITE_NAME}` : `${title} | GoBus`);

/** Absolute URL for a site path. */
export const abs = (path: string) => SITE_URL + (path === '/' ? '/' : path);

/** Seed data stores local images as "assets/img/x.jpg"; serve them from /public. */
export const asset = (src: string) => (/^(https?:)?\/\//.test(src) || src.startsWith('/') ? src : '/' + src);

/** URL of a content image at a given width: Unsplash id or URL, Cloudinary upload, or a local /assets path. */
export function unsplash(idOrUrl: string, w: number, q = 80, extra = '') {
  if (!idOrUrl) return '/assets/img/hero.jpg'; // no image chosen in the admin yet
  if (!idOrUrl.startsWith('photo-') && !/^https?:/.test(idOrUrl)) return asset(idOrUrl);
  if (!/^https?:/.test(idOrUrl)) return `https://images.unsplash.com/${idOrUrl}?auto=format&fit=crop&q=${q}&w=${w}${extra}`;
  try {
    const u = new URL(idOrUrl);
    if (u.hostname === 'res.cloudinary.com') {
      // Uploaded in the admin: ask Cloudinary for the right size and format.
      return idOrUrl.replace(/\/image\/upload\/(?=v\d+\/)/, `/image/upload/f_auto,q_auto,c_limit,w_${w}/`);
    }
    if (u.hostname !== 'images.unsplash.com') return idOrUrl;
    u.searchParams.set('w', String(w));
    return u.toString();
  } catch {
    return idOrUrl;
  }
}

/** next/image only optimises hosts listed in next.config.ts; a photo linked from any other site is shown as it is. */
export const plainImage = (src: string) => /^https?:/.test(src) && !/^https:\/\/(images\.unsplash|res\.cloudinary)\.com\//.test(src);

/** Ids of the sections present on each page. Links to a section that is not on the
    current page point to the page that has it (same rule as build_pages.py). */
export type Anchors = readonly string[];
export const ANCHORS = {
  home: ['home', 'fleet', 'where', 'charter', 'tour', 'about', 'quote', 'reviews', 'faq'],
  services: ['charter', 'quote'],
  pricing: ['rates', 'quote'],
  service: ['service', 'quote'],
  about: ['about', 'where', 'reviews'],
  contact: ['contact', 'faq'],
  blog: ['posts'],
  post: ['article', 'more'],
  notFound: ['go'],
} as const satisfies Record<string, Anchors>;

const ELSEWHERE: Record<string, string> = { home: '/', quote: '/#quote', about: '/about', charter: '/services' };
export function href(anchors: Anchors, id: string) {
  if (anchors.includes(id)) return '#' + id;
  return ELSEWHERE[id] ?? '/#' + id;
}

/** Links inside post bodies were written for the static site (../index.html#quote etc.). */
export function fixLegacyLinks(html: string) {
  return html.replace(/href="(?:\.\.\/)*(?:blog\/)?([a-z0-9-]+)\.html(#[^"]*)?"/gi, (_m, page: string, hash = '') => {
    const known: Record<string, string> = { index: '/', services: '/services', about: '/about', contact: '/contact', blog: '/blog' };
    const path = known[page] ?? `/blog/${page}`;
    return `href="${path === '/' && hash ? '/' + hash : path + hash}"`;
  });
}

export const pad2 = (n: number) => String(n).padStart(2, '0');

/** "Dec 7, 2026" */
export function niceDate(iso: string) {
  const d = new Date(iso.length === 10 ? iso + 'T12:00:00Z' : iso);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}
export const isoDay = (iso: string) => (iso || '').slice(0, 10);

/** Strip tags (for titles/alt text built from HTML fields). */
export const plain = (html: string) =>
  html.replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

/** Admin-entered rich text fields only allow a few inline tags. */
export function inlineHtml(html: string) {
  return html
    .replace(/<(?!\/?(em|b|strong|i|mark|br)\b)[^>]*>/gi, '')
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '');
}

export const telHref = (e164: string) => 'tel:' + e164.replace(/[^\d+]/g, '');

/** Post keywords come back as an array from the API, as a comma string in the seed. */
export const keywords = (kw: string | string[] | undefined) =>
  (Array.isArray(kw) ? kw : (kw || '').split(',')).map((k) => k.trim()).filter(Boolean);
