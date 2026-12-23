import { preload } from 'react-dom';
import Shell from '@/components/Shell';
import PageHero from '@/components/PageHero';
import ServiceStrip from '@/components/ServiceStrip';
import About from '@/components/About';
import Areas from '@/components/Areas';
import Reviews from '@/components/Reviews';
import { getAreas, getReviews, getSettings } from '@/lib/api';
import { business, crumbs, graph, pageMetadata } from '@/lib/seo';
import { ANCHORS, SITE_URL, href } from '@/lib/site';

export const revalidate = 3600;

export const metadata = pageMetadata({
  path: '/about',
  title: 'About Us: Chicago Charter Bus Company',
  description:
    'Go Bus City Travel is a Chicago charter bus company: professional drivers, modern coaches and one clear price for group trips across Chicagoland.',
});

const HERO = '/assets/img/hero-about.jpg';

export default async function AboutPage() {
  preload(HERO, { as: 'image', fetchPriority: 'high' });
  const [settings, areas, reviews] = await Promise.all([getSettings(), getAreas(), getReviews()]);
  const a = ANCHORS.about;
  const ld = graph([
    business(settings),
    crumbs([['Home', '/'], ['About us', '/about']]),
    { '@type': 'AboutPage', url: `${SITE_URL}/about`, name: 'About Go Bus City Travel', about: { '@id': `${SITE_URL}/#business` } },
  ]);
  return (
    <Shell settings={settings} anchors={a} current="about" image={HERO} pageClass="pg-about" jsonLd={ld}>
      <PageHero
        crumbs={[{ label: 'About us' }]}
        title="Chicago's group <em>bus team.</em>"
        lead="Professional drivers, modern coaches and one clear price for every group trip across Chicago and the suburbs."
        pill={['✶', 'Door to door\nChicagoland']}
        down="about"
        downLabel="Scroll to about us"
        image={HERO}
      />
      <ServiceStrip items={settings.serviceStrip} href={href(a, 'quote')} />
      <About anchors={a} settings={settings} />
      <Areas data={areas} anchors={a} eyebrow={settings.serviceArea} />
      <Reviews reviews={reviews} />
    </Shell>
  );
}
