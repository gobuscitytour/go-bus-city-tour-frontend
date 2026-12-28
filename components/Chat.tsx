import { getAgent, getFaqs, getPricing, getServices } from '@/lib/api';
import { type Anchors, href, telHref } from '@/lib/site';
import type { Settings } from '@/lib/types';

/* Chat window (round button, bottom right). It gives automatic answers taken from the admin's content:
   FAQs, prices, service area and contact details. Behaviour and matching: public/assets/js/site.js.
   Its name, status and on/off switch: admin > Chat agent.
   Nothing the visitor types is sent or saved. */

interface Item {
  q: string;
  a: string;
  /** Extra words that lead to this answer. */
  k?: string;
  link?: { href: string; label: string };
}

/* The GoBus agent: a small bus robot (plain img: next/image does not serve SVG) */
// eslint-disable-next-line @next/next/no-img-element
const BOT = <img src="/assets/img/gobus-agent.svg" alt="" width={96} height={96} />;
const X = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m6 6 12 12M18 6 6 18" /></svg>;

export default async function Chat({ settings, anchors }: { settings: Settings; anchors: Anchors }) {
  const [saved, faqs, pricing, services] = await Promise.all([getAgent(), getFaqs(), getPricing(), getServices()]);
  const agent = saved ?? { title: 'GoBus Agent', status: 'Online', active: true };
  if (!agent.active) return null;
  const quote = { href: href(anchors, 'quote'), label: 'Get a free quote' };
  const items: Item[] = [];
  if (pricing.length)
    items.push({
      q: 'What are your prices?',
      k: 'price prices pricing cost costs rate rates much charge fee expensive cheap budget dollars daily minimum',
      a: `Typical price ranges:\n\n${pricing.map((p) => `${p.name}\n${p.rates.map((r) => `• ${r.label}: ${r.price}`).join('\n')}`).join('\n\n')}\n\nThese are estimates. Your exact price comes with your quote.`,
      link: { href: '/pricing', label: 'See the pricing page' },
    });
  faqs.forEach((f) => items.push({ q: f.question, a: f.answer }));
  if (services.length)
    items.push({
      q: 'What kinds of trips do you do?',
      k: `service services kind type event trip offer ${services.map((s) => `${s.title} ${s.serviceName}`).join(' ')}`,
      a: `We drive groups for:\n${services.map((s) => `• ${s.title}`).join('\n')}`,
      link: { href: '/services', label: 'See all services' },
    });
  if (settings.serviceArea)
    items.push({
      q: 'Which areas do you serve?',
      k: 'area areas where drive travel location locations county counties suburb suburbs city serve cover coverage',
      a: `We serve ${settings.serviceArea}.${settings.counties?.length ? ` Counties: ${settings.counties.join(', ')}.` : ''}`,
      link: quote,
    });
  items.push({
    q: 'How can I contact you?',
    k: 'contact phone number call email mail whatsapp talk speak person human agent someone',
    a: [settings.phone && `Call: ${settings.phone}`, settings.email && `Email: ${settings.email}`].filter(Boolean).join('\n') || 'Send us a message from our contact page.',
    link: { href: '/contact#contact', label: 'Send a message' },
  });
  const wa = settings.whatsapp.replace(/\D/g, '');

  return (
    <div className="chat" id="chat" data-status={agent.status.toLowerCase()} data-lenis-prevent="">
      <button className="chat__open" type="button" aria-expanded="false" aria-controls="chatBox" aria-label="Open chat">
        <span className="chat__i1" aria-hidden="true">{BOT}</span>
        <span className="chat__i2" aria-hidden="true">{X}</span>
      </button>
      {/* Small greeting beside the button while the visitor is idle (site.js) */}
      <div className="chat__tip" data-name={agent.title} hidden>
        <button className="chat__say" type="button"></button>
        <button className="chat__tipx" type="button" aria-label="Hide this message">{X}</button>
      </div>
      <section className="chat__box" id="chatBox" role="dialog" aria-labelledby="chatTitle" hidden>
        <header className="chat__head">
          <span className="chat__bot" aria-hidden="true">{BOT}</span>
          <div><h2 id="chatTitle">{agent.title}</h2>{agent.status ? <p>{agent.status}</p> : null}</div>
          <button className="chat__x" type="button" aria-label="Close chat">{X}</button>
        </header>
        <div className="chat__log" role="log" aria-live="polite" tabIndex={0} aria-label="Conversation"></div>
        <nav className="chat__acts" aria-label="Contact options">
          <a href={quote.href}>Get a quote</a>
          {wa ? <a href={`https://wa.me/${wa}?text=${encodeURIComponent('Hi GoBus, I have a question about a charter bus.')}`} target="_blank" rel="noopener">WhatsApp</a> : null}
          {settings.phoneE164 ? <a href={telHref(settings.phoneE164)}>Call us</a> : null}
        </nav>
        <form className="chat__form" autoComplete="off">
          <input name="q" aria-label="Your question" placeholder="Type your question" maxLength={200} enterKeyHint="send" />
          <button type="submit" aria-label="Send"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg></button>
        </form>
        <script type="application/json" id="chatData" dangerouslySetInnerHTML={{ __html: JSON.stringify(items).replace(/</g, '\\u003c') }} />
      </section>
    </div>
  );
}
