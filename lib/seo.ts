import type { Metadata } from 'next';
import type { Faq, Service, Settings } from './types';
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL, abs, fullTitle } from './site';

/* Per-page metadata + JSON-LD, matching the static site's <head> (tools/build_pages.py). */

export function pageMetadata(opts: {
  path: string;
  /** Short title; the brand suffix is added like the static site. Pass `absoluteTitle` to skip that. */
  title?: string;
  absoluteTitle?: string;
  description: string;
  ogDescription?: string;
  twitterDescription?: string;
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  section?: string;
  robots?: string;
}): Metadata {
  const full = opts.absoluteTitle ?? fullTitle(opts.title ?? SITE_NAME);
  const url = abs(opts.path);
  const image = opts.image ?? DEFAULT_OG_IMAGE;
  const imageAlt = opts.imageAlt ?? (opts.image ? opts.title ?? full : 'Chicago skyline illuminated at night');
  return {
    title: { absolute: full },
    description: opts.description,
    alternates: { canonical: url },
    ...(opts.robots ? { robots: opts.robots } : {}),
    openGraph: {
      type: opts.type ?? 'website',
      siteName: SITE_NAME,
      locale: 'en_US',
      url,
      title: full,
      description: opts.ogDescription ?? opts.description,
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
      ...(opts.type === 'article' ? { publishedTime: opts.publishedTime, section: opts.section } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: full,
      description: opts.twitterDescription ?? opts.description,
      images: [image],
    },
  };
}

const phoneLd = (s: Settings) => {
  const d = s.phoneE164.replace(/\D/g, '');
  return d.length === 11 ? `+${d[0]}-${d.slice(1, 4)}-${d.slice(4, 7)}-${d.slice(7)}` : s.phoneE164;
};

function postal(s: Settings) {
  // "Michigan Ave & Monroe St, Chicago, IL 60603"
  const m = s.address.match(/^(.*?),\s*([^,]+),\s*([A-Z]{2})\s+(\d{5})/);
  return {
    '@type': 'PostalAddress',
    streetAddress: m ? m[1] : s.address,
    addressLocality: m ? m[2] : 'Chicago',
    addressRegion: m ? m[3] : 'IL',
    postalCode: m ? m[4] : '',
    addressCountry: 'US',
  };
}

/** Short LocalBusiness node used on every sub-page. */
export const business = (s: Settings) => ({
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#business`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/assets/img/gobus-logo.png`,
  telephone: phoneLd(s),
  address: postal(s),
});

export const crumbs = (items: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE_URL + path })),
});

export const graph = (nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });

/** Home page graph: full LocalBusiness, WebSite and FAQPage (from the FAQ API). */
export function homeGraph(s: Settings, faqs: Faq[], counties: string[], services: Service[]) {
  const profiles = Object.values(s.social ?? {}).filter((u) => /^https?:/.test(u || ''));
  return graph([
    {
      ...business(s),
      alternateName: 'GO BUS',
      description: 'Charter and private bus rental in Chicago for corporate events, weddings, school trips, sports teams, airport transfers and private group tours.',
      image: 'https://images.unsplash.com/photo-1742234574058-56ed4c02fc35?auto=format&fit=crop&w=1200&q=80',
      email: s.email,
      priceRange: '$$',
      ...(profiles.length ? { sameAs: profiles } : {}),
      areaServed: [
        { '@type': 'City', name: 'Chicago' },
        { '@type': 'Place', name: 'Chicagoland' },
        ...counties.map((c) => ({ '@type': 'AdministrativeArea', name: `${c} County, IL` })),
        { '@type': 'Airport', name: "O'Hare International Airport" },
        { '@type': 'Airport', name: 'Chicago Midway International Airport' },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Charter & private bus services',
        itemListElement: services.map((x) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: x.title, url: `${SITE_URL}/services/${x.slug}` } })),
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      publisher: { '@id': `${SITE_URL}/#business` },
      inLanguage: 'en-US',
    },
    ...(faqs.length ? [{
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
    }] : []),
  ]);
}
