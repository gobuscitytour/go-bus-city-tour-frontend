/* Content types returned by the backend (`data` of each /api/v1 response).
   Field names follow ARCHITECTURE.md section 1. Mongo adds _id/createdAt/updatedAt. */

export interface Doc {
  _id?: string;
  id?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ImageRef {
  src: string;
  alt: string;
  focus?: string;
}

export interface Settings extends Doc {
  siteName: string;
  brand: string;
  phone: string;
  phoneE164: string;
  whatsapp: string;
  email: string;
  address: string;
  serviceArea: string;
  passengerRange: string;
  /** May contain <em> for the italic accent. */
  heroTitle: string;
  heroLead: string;
  serviceStrip: string[];
  counties?: string[];
  /** Text on the /pricing page. */
  pricingLead?: string;
  pricingNotes?: { title: string; text: string }[];
  /** About section on / and /about. */
  about?: {
    image?: ImageRef;
    badgeTitle?: string;
    badgeEm?: string;
    badgeText?: string;
    eyebrow?: string;
    title?: string;
    titleEm?: string;
    /** A blank line starts a new paragraph. */
    text?: string;
    points?: { title: string; text: string }[];
  };
  social: Partial<Record<'instagram' | 'facebook' | 'tiktok' | 'youtube' | 'linkedin' | 'x', string>>;
}

export interface Service extends Doc {
  slug: string;
  title: string;
  /** Value used in the quote form "Service" dropdown. */
  serviceName: string;
  summary: string;
  tagline: { highlight: string; rest: string; em: string };
  image: ImageRef;
  /** Header dropdown + footer list. */
  menu?: { show?: boolean; label?: string; note?: string };
  featured: boolean;
  order: number;
  published: boolean;
  seo?: { title?: string; description?: string };
}

export type TripKey = 'one-way' | 'round-trip' | 'hourly';

export interface TripOption extends Doc {
  key: TripKey;
  title: string;
  description: string;
  badge: { symbol: string; label: string };
  bestFor: string[];
  quoteValue: string;
  image: ImageRef;
  order: number;
  published: boolean;
}

/** One price card on /pricing. */
/** Chat agent (public part; the persona is never sent here). */
export interface Agent {
  title: string;
  status: string;
  active: boolean;
}

export interface Pricing extends Doc {
  name: string;
  seats: string;
  description: string;
  rates: { label: string; price: string }[];
  order: number;
  published: boolean;
}

export interface Faq extends Doc {
  question: string;
  answer: string;
  category: string;
  order: number;
  published: boolean;
}

export interface Place {
  name: string;
  dropValue: string;
}

export interface Area extends Doc {
  slug: string;
  title: string;
  titleEm: string;
  description: string;
  label: string;
  image: string;
  places: Place[];
  order: number;
  published: boolean;
}

export interface AreasPayload {
  areas: Area[];
  counties: string[];
}

export interface Review extends Doc {
  /** May contain <em>. */
  quoteHtml: string;
  author: string;
  context: string;
  rating: number;
  image: { src: string; alt: string; focus?: string };
  order: number;
  published: boolean;
}

export interface Post extends Doc {
  slug: string;
  title: string;
  /** HTML (may contain <em>). */
  h1: string;
  /** Plain SEO title. */
  seo: string;
  desc: string;
  cat: string;
  mins: number;
  /** Unsplash photo id (e.g. "photo-1494523637905-2c470e4312d0") or a full image URL. */
  img: string;
  alt: string;
  excerpt: string;
  kw: string | string[];
  /** Full HTML; omitted in list responses. */
  body?: string;
  publishedAt: string;
  published: boolean;
  /** Optional card notch text (not yet in the contract; see README). */
  tagline?: { highlight: string; rest?: string; em: string };
}
