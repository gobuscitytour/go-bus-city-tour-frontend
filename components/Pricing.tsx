import type { Pricing, Settings } from '@/lib/types';
import { type Anchors, href } from '@/lib/site';
import { RedBtn } from './icons';

/* Estimated rates per bus. Prices come from the admin's Pricing section;
   the description and the notes from its Settings page. */
export default function PricingCards({ anchors, settings, prices }: { anchors: Anchors; settings: Settings; prices: Pricing[] }) {
  const notes = settings.pricingNotes ?? [];
  return (
    <section className="section" id="rates" aria-labelledby="rates-title">
      <div className="wrap">
        <div className="section-head rv">
          <div><p className="eyebrow">Estimated rates</p>
          <h2 id="rates-title">Plan your budget{' '}<em className="nl">before you book.</em></h2></div>
          {settings.pricingLead ? <p className="lead">{settings.pricingLead}</p> : null}
        </div>
        <div className="pr rv" hidden={!prices.length}>
          {prices.map((v) => (
            <article className="pr__card" key={v._id ?? v.name}>
              <div className="pr__head">
                <h3>{v.name}</h3>
                {v.description ? <p>{v.description}</p> : null}
                {v.seats ? <div className="wd__notch"><p className="wd__badge"><b>{v.seats}</b><span>Passengers</span></p></div> : null}
              </div>
              <dl className="pr__rates">
                {v.rates.map((r, i) => (
                  <div key={i}><dt>{r.label}</dt><dd>{r.price}</dd></div>
                ))}
              </dl>
            </article>
          ))}
        </div>
        <ul className="pr__notes rv" hidden={!notes.length}>
          {notes.map((n, i) => <li key={i}><b>{n.title}</b><p>{n.text}</p></li>)}
        </ul>
        <div className="pr__cta rv">
          <RedBtn href={href(anchors, 'quote')}>Request a quote</RedBtn>
          <a className="link" href={href(anchors, 'fleet')}>See trip options</a>
        </div>
      </div>
    </section>
  );
}
