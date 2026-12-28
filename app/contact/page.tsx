import { preload } from 'react-dom';
import Shell from '@/components/Shell';
import PageHero from '@/components/PageHero';
import ContactCard from '@/components/ContactCard';
import Faq from '@/components/Faq';
import { getFaqs, getSettings } from '@/lib/api';
import { business, crumbs, graph, pageMetadata } from '@/lib/seo';
import { ANCHORS, SITE_URL } from '@/lib/site';

export const revalidate = 3600;

export const metadata = pageMetadata({
  path: '/contact',
  title: 'Contact Us: Chicago Charter Bus',
  description: 'Contact Go Bus City Travel: call, chat on WhatsApp, email us or send a message. Charter bus service across Chicago and the suburbs.',
});

const HERO = '/assets/img/hero-contact.jpg';

export default async function ContactPage() {
  preload(HERO, { as: 'image', fetchPriority: 'high' });
  const [settings, faqs] = await Promise.all([getSettings(), getFaqs()]);
  const a = ANCHORS.contact;
  const biz = business(settings);
  const ld = graph([
    biz,
    crumbs([['Home', '/'], ['Contact', '/contact']]),
    {
      '@type': 'ContactPage',
      url: `${SITE_URL}/contact`,
      name: 'Contact Go Bus City Travel',
      about: { '@id': `${SITE_URL}/#business` },
      mainEntity: {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#business`,
        contactPoint: [{ '@type': 'ContactPoint', telephone: biz.telephone, contactType: 'customer service', areaServed: 'US-IL', availableLanguage: 'English' }],
      },
    },
  ]);
  return (
    <Shell settings={settings} anchors={a} current="contact" image={HERO} pageClass="pg-contact" jsonLd={ld}>
      <PageHero
        crumbs={[{ label: 'Contact' }]}
        title="Talk to us, <em>we're here.</em>"
        lead="WhatsApp, email or send a message. Real people who know Chicago, ready to help with your trip."
        pill={['Hi!', 'Say\nhello']}
        down="contact"
        downLabel="Scroll to contact details"
        image={HERO}
      />
      <ContactCard settings={settings} anchors={a} />
      <Faq faqs={faqs} anchors={a} />
    </Shell>
  );
}
