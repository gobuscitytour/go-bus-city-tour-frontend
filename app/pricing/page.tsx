import { preload } from 'react-dom';
import Shell from '@/components/Shell';
import PageHero from '@/components/PageHero';
import PricingCards from '@/components/Pricing';
import QuoteSection from '@/components/QuoteSection';
import { getPricing, getServices, getSettings } from '@/lib/api';
import { business, crumbs, graph, pageMetadata } from '@/lib/seo';
import { ANCHORS, SITE_URL } from '@/lib/site';

export const revalidate = 3600;

export const metadata = pageMetadata({
  path: '/pricing',
  title: 'Charter Bus Prices in Chicago',
  description:
    'Estimated charter bus prices in Chicago: 4-hour minimum, additional hour and daily rates for mini coaches and full-size coaches.',
});

const HERO = '/assets/img/trip-hourly.jpg';

export default async function PricingPage() {
  preload(HERO, { as: 'image', fetchPriority: 'high' });
  const [settings, services, prices] = await Promise.all([getSettings(), getServices(), getPricing()]);
  const a = ANCHORS.pricing;
  const ld = graph([
    business(settings),
    crumbs([['Home', '/'], ['Pricing', '/pricing']]),
    { '@type': 'WebPage', url: `${SITE_URL}/pricing`, name: 'Charter bus prices in Chicago', about: { '@id': `${SITE_URL}/#business` } },
  ]);
  return (
    <Shell settings={settings} anchors={a} current="pricing" image={HERO} jsonLd={ld}>
      <PageHero
        crumbs={[{ label: 'Pricing' }]}
        title="Charter bus prices, <em>made clear.</em>"
        lead="See what a bus usually costs in Chicago, by the hour or for the day. Then get an exact price for your trip."
        pill={['✶', 'Estimated\nrates']}
        down="rates"
        downLabel="Scroll to the rates"
        image={HERO}
      />
      <PricingCards anchors={a} settings={settings} prices={prices} />
      <QuoteSection settings={settings} services={services} />
    </Shell>
  );
}
