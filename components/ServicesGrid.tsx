import Image from 'next/image';
import type { Service } from '@/lib/types';
import { type Anchors, href, plainImage, unsplash } from '@/lib/site';
import { RedBtn } from './icons';

export const CARD_SIZES = '(max-width:640px) 92vw, (max-width:1000px) 46vw, 31vw';

/** Generic photo card with the notched tagline (services and blog posts share it). */
export function EvCard(props: {
  img: string;
  alt: string;
  focus?: string;
  tagline: { highlight: string; rest?: string; em: string };
  cta: { href: string; label: string; service?: string };
  children: React.ReactNode;
}) {
  const { img, alt, focus = '50% 50%', tagline, cta, children } = props;
  return (
    <article className="ev__card">
      <div className="ev__pic">
        <span className="ev__ph">
          <Image src={unsplash(img, 2400)} unoptimized={plainImage(img)} alt={alt} width={1600} height={1067} sizes={CARD_SIZES} style={{ '--fp': focus } as React.CSSProperties} />
        </span>
        <p className="ev__notch">
          <span className="ev__say">
            <b><mark>{tagline.highlight}</mark>{tagline.rest ? ' ' + tagline.rest : null}</b>
            <em>{tagline.em}</em>
          </span>
        </p>
        <div className="ev__cta">
          {cta.service ? <RedBtn href={cta.href} data-service={cta.service}>{cta.label}</RedBtn> : <RedBtn href={cta.href}>{cta.label}</RedBtn>}
        </div>
      </div>
      <div className="ev__body">{children}</div>
    </article>
  );
}

export function ServiceCard({ s, quote }: { s: Service; quote: string }) {
  return (
    <EvCard img={s.image.src} alt={s.image.alt} focus={s.image.focus} tagline={s.tagline} cta={{ href: quote, label: 'Request a quote', service: s.serviceName }}>
      <h3><a href={`/services/${s.slug}`}>{s.title}</a></h3>
      <p>{s.summary}</p>
    </EvCard>
  );
}

/* Services grid. `home`: the first 4 services (admin order) + "See all services"; `all`: every service, open. */
export default function ServicesGrid({ services, anchors, variant }: { services: Service[]; anchors: Anchors; variant: 'home' | 'all' }) {
  const quote = href(anchors, 'quote');
  const home = variant === 'home';
  if (home && !services.length) return null;
  return (
    <section className={home ? 'section section--join' : 'section'} id="charter" aria-labelledby="svc-title">
      <div className="wrap">
        <div className="section-head rv">
          <div><p className="eyebrow">{home ? 'Charter & private bus services' : 'All services'}</p>
            <h2 id="svc-title">Charter buses for{' '}<em className="nl">every Chicago trip.</em></h2></div>
          <p className="lead">One bus company for every kind of group trip, with a driver who knows the city. Pick your trip and we&apos;ll send a quote with the right vehicle.</p>
        </div>

        <div className={home ? 'ev' : 'ev is-open'} id="evGrid">
          {services.map((s) => <ServiceCard key={s.slug} s={s} quote={quote} />)}
        </div>
        {services.length ? null : <p className="lead">Our services list is being updated. Call us or request a quote and we&apos;ll help you right away.</p>}
        {home ? <div className="ev__more"><RedBtn href="/services">See all services</RedBtn></div> : null}
      </div>
    </section>
  );
}
