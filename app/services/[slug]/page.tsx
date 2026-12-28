import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { preload } from 'react-dom';
import Shell from '@/components/Shell';
import PageHero from '@/components/PageHero';
import Ride from '@/components/Ride';
import QuoteSection from '@/components/QuoteSection';
import { ServiceCard } from '@/components/ServicesGrid';
import { BtnIc } from '@/components/icons';
import { getService, getServices, getSettings } from '@/lib/api';
import { business, crumbs, graph, pageMetadata } from '@/lib/seo';
import { SERVICE_SEO } from '@/lib/service-seo';
import { ANCHORS, SITE_URL, unsplash } from '@/lib/site';

export const revalidate = 3600;
/** Services added in the admin after the build are rendered on first visit, then cached. */
export const dynamicParams = true;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((s) => ({ slug: s.slug }));
}

const metaTitle = (title: string) => (/chicago/i.test(title) ? title : `${title} in Chicago`);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = await getService(slug);
  if (!s) return { title: 'Page Not Found', robots: 'noindex, follow' };
  return pageMetadata({
    path: `/services/${s.slug}`,
    title: s.seo?.title || SERVICE_SEO[s.slug]?.title || metaTitle(s.title),
    description: s.seo?.description || SERVICE_SEO[s.slug]?.description || `${s.summary} Charter bus service across Chicago and the suburbs. Free quotes.`,
    image: unsplash(s.image.src, 1200, 80, '&h=630'),
    imageAlt: s.image.alt,
  });
}

/* SEO landing page for one service: hero with the service photo, short intro + quote CTA,
   how booking works, other services, and the quote form with this service preselected. */
export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const [settings, service, services] = await Promise.all([getSettings(), getService(slug), getServices()]);
  if (!service) notFound();
  const heroImg = unsplash(service.image.src, 2400);
  preload(heroImg, { as: 'image', fetchPriority: 'high' });
  const a = ANCHORS.service;
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const { highlight, rest, em } = service.tagline;
  const ld = graph([
    business(settings),
    crumbs([['Home', '/'], ['Services', '/services'], [service.title, `/services/${service.slug}`]]),
    {
      '@type': 'Service',
      '@id': `${SITE_URL}/services/${service.slug}#service`,
      name: service.title,
      description: service.summary,
      serviceType: 'Charter bus rental',
      url: `${SITE_URL}/services/${service.slug}`,
      image: unsplash(service.image.src, 1200),
      areaServed: { '@type': 'City', name: 'Chicago' },
      provider: { '@id': `${SITE_URL}/#business` },
    },
  ]);
  return (
    <Shell settings={settings} anchors={a} current="services" image={heroImg} jsonLd={ld}>
      <PageHero
        crumbs={[{ label: 'Services', href: '/services' }, { label: service.serviceName }]}
        title={`${highlight}${rest ? ' ' + rest : ''} <em>${em}</em>`}
        lead={service.summary}
        pill={[settings.passengerRange.replace(/\s*to\s*/i, '–'), 'Seats per\ncoach']}
        down="service"
        downLabel="Scroll to the service"
        image={heroImg}
      />
      <section className="section" id="service" aria-labelledby="service-title">
        <div className="wrap post__grid">
          <article className="post__body">
            <p className="post__meta"><span>Charter service</span><span>{settings.serviceArea}</span></p>
            <h2 id="service-title">{service.title}</h2>
            <p className="post__lead">{service.summary}</p>
            <p>
              Tell us your date, pickup and drop-off and how many people are riding. We reply with the right vehicle,
              availability and one clear price, with a professional driver who knows Chicago.
            </p>
            <p>
              Groups of {settings.passengerRange} passengers, one way, round trip or by the hour, anywhere in {settings.serviceArea}.
            </p>
          </article>
          <aside className="post__side" aria-label="Get a quote">
            <div className="post__cta">
              <h3>Planning a{' '}<em>group trip?</em></h3>
              <p>Tell us the date, route and group size. We reply with one clear price.</p>
              <a className="btn btn--red" href="#quote" data-service={service.serviceName}><span className="btn__tx">Get a free quote</span><BtnIc /></a>
            </div>
          </aside>
        </div>
      </section>
      <Ride anchors={a} />
      {others.length ? (
        <section className="section section--join" id="more" aria-labelledby="more-title">
          <div className="wrap">
            <div className="section-head rv">
              <div><p className="eyebrow">More services</p>
                <h2 id="more-title">Charter buses for{' '}<em className="nl">every Chicago trip.</em></h2></div>
              <p className="lead">One bus company for every kind of group trip.{' '}<a href="/services">See all services</a>.</p>
            </div>
            <div className="ev is-open">
              {others.map((s) => <ServiceCard key={s.slug} s={s} quote="#quote" />)}
            </div>
          </div>
        </section>
      ) : null}
      <QuoteSection settings={settings} services={services} service={service.serviceName} />
    </Shell>
  );
}
