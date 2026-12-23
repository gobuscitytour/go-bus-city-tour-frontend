import { preload } from 'react-dom';
import Shell from '@/components/Shell';
import PageHero from '@/components/PageHero';
import ServiceStrip from '@/components/ServiceStrip';
import ServicesGrid from '@/components/ServicesGrid';
import Ride from '@/components/Ride';
import QuoteSection from '@/components/QuoteSection';
import { getServices, getSettings } from '@/lib/api';
import { business, crumbs, graph, pageMetadata } from '@/lib/seo';
import { ANCHORS, SITE_URL } from '@/lib/site';

export const revalidate = 3600;

export const metadata = pageMetadata({
  path: '/services',
  title: 'Charter Bus Services in Chicago',
  description:
    "Charter bus services across Chicago: weddings, O'Hare and Midway transfers, corporate events, school trips, sports teams, conventions and more. Free quotes.",
});

const HERO = '/assets/img/hero-services.jpg';

export default async function ServicesPage() {
  preload(HERO, { as: 'image', fetchPriority: 'high' });
  const [settings, services] = await Promise.all([getSettings(), getServices()]);
  const a = ANCHORS.services;
  const ld = graph([
    business(settings),
    crumbs([['Home', '/'], ['Services', '/services']]),
    {
      '@type': 'ItemList',
      name: 'Charter bus services in Chicago',
      itemListElement: services.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Service',
          name: s.title,
          url: `${SITE_URL}/services/${s.slug}`,
          serviceType: 'Charter bus rental',
          areaServed: { '@type': 'City', name: 'Chicago' },
          provider: { '@id': `${SITE_URL}/#business` },
        },
      })),
    },
  ]);
  return (
    <Shell settings={settings} anchors={a} current="services" image={HERO} jsonLd={ld}>
      <PageHero
        crumbs={[{ label: 'Services' }]}
        title="A bus for <em>every trip</em> in Chicago."
        lead="Weddings, airport runs, school trips, team travel and more. Pick your trip and we'll send one clear price."
        pill={[String(services.length), 'Group\nservices']}
        down="charter"
        downLabel="Scroll to all services"
        image={HERO}
      />
      <ServiceStrip items={services.map((s) => s.serviceName)} href="#charter" />
      <ServicesGrid services={services} anchors={a} variant="all" />
      <Ride anchors={a} />
      <QuoteSection settings={settings} services={services} />
    </Shell>
  );
}
