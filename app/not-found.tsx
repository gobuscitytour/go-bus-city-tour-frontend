import type { Metadata } from 'next';
import Shell from '@/components/Shell';
import PageHero from '@/components/PageHero';
import { BtnIc } from '@/components/icons';
import { getSettings } from '@/lib/api';
import { ANCHORS } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: 'Page Not Found | Go Bus City Travel' },
  description: 'This page does not exist. Find charter bus services, guides and a free quote at Go Bus City Travel.',
  robots: 'noindex, follow',
};

export default async function NotFound() {
  const settings = await getSettings();
  return (
    <Shell settings={settings} anchors={ANCHORS.notFound} current={null}>
      <PageHero
        crumbs={[{ label: 'Page not found' }]}
        title="This stop is <em>not on the route.</em>"
        lead="The page you were looking for has moved or never existed. Head back home, browse our services or request a free quote."
        pill={['404', 'Wrong\nstop']}
        down="go"
        downLabel="Scroll to the links"
      />
      <section className="section" id="go" aria-label="Helpful links">
        <div className="wrap" style={{ display: 'flex', flexWrap: 'wrap', gap: '.8rem', justifyContent: 'center' }}>
          <a className="btn btn--red" href="/"><span className="btn__tx">Back to home</span><BtnIc /></a>
          <a className="btn btn--ink" href="/services"><span className="btn__tx">See all services</span><BtnIc /></a>
          <a className="btn btn--line" href="/#quote"><span className="btn__tx">Get a free quote</span><BtnIc /></a>
        </div>
      </section>
    </Shell>
  );
}
