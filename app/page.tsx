import { preload } from 'react-dom';
import Shell from '@/components/Shell';
import Hero from '@/components/Hero';
import ServiceStrip from '@/components/ServiceStrip';
import TripOptions from '@/components/TripOptions';
import Areas from '@/components/Areas';
import ServicesGrid from '@/components/ServicesGrid';
import Ride from '@/components/Ride';
import Tour from '@/components/Tour';
import About from '@/components/About';
import QuoteSection from '@/components/QuoteSection';
import Reviews from '@/components/Reviews';
import Faq from '@/components/Faq';
import { getAreas, getFaqs, getReviews, getServices, getSettings, getTripOptions } from '@/lib/api';
import { pageMetadata, homeGraph } from '@/lib/seo';
import { ANCHORS } from '@/lib/site';

export const revalidate = 3600;

export const metadata = pageMetadata({
  path: '/',
  absoluteTitle: 'Charter Bus Rental in Chicago | Go Bus City Travel',
  description:
    "Charter bus and private coach rental in Chicago for corporate events, weddings, school trips, sports teams and O'Hare & Midway airport transfers. 25 to 56 passengers. Get a free quote.",
  ogDescription:
    'Modern coaches and professional drivers for corporate teams, weddings, schools, sports and airport transfers across Chicago. Chicago City Tour launching April 2027.',
  twitterDescription: 'Charter and private bus service across Chicago, 25 to 56 passengers. Free quotes.',
});

const HERO = '/assets/img/hero.jpg';

export default async function HomePage() {
  preload(HERO, { as: 'image', fetchPriority: 'high' });
  const [settings, featured, services, trips, areas, reviews, faqs] = await Promise.all([
    getSettings(),
    getServices({ featured: true }),
    getServices(),
    getTripOptions(),
    getAreas(),
    getReviews(),
    getFaqs(),
  ]);
  const a = ANCHORS.home;
  return (
    <Shell settings={settings} anchors={a} current="home" image={HERO} jsonLd={homeGraph(settings, faqs, areas.counties, services.map((s) => s.title))}>
      <Hero settings={settings} />
      <ServiceStrip items={settings.serviceStrip} href="#quote" />
      <TripOptions trips={trips} anchors={a} />
      <Areas data={areas} anchors={a} eyebrow={settings.serviceArea} />
      <ServicesGrid services={featured} anchors={a} variant="home" />
      <Ride anchors={a} />
      <Tour />
      <About anchors={a} settings={settings} />
      <QuoteSection settings={settings} services={services} />
      <Reviews reviews={reviews} />
      <Faq faqs={faqs} anchors={a} />
    </Shell>
  );
}
