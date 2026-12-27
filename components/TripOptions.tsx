import Image from 'next/image';
import type { TripOption } from '@/lib/types';
import { type Anchors, href, plainImage, unsplash } from '@/lib/site';
import { RedBtn } from './icons';

/** "one way" -> one<br/>way */
function TwoLines({ text }: { text: string }) {
  const i = text.indexOf(' ');
  return i < 0 ? <>{text}</> : <>{text.slice(0, i)}<br />{text.slice(i + 1)}</>;
}

export default function TripOptions({ trips, anchors }: { trips: TripOption[]; anchors: Anchors }) {
  if (!trips.length) return null;
  const quote = href(anchors, 'quote');
  return (
    <section className="section fleetsec" id="fleet" aria-labelledby="fleet-title">
      <div className="wrap">
        <div className="section-head rv">
          <div><p className="eyebrow">Trip options</p>
            <h2 id="fleet-title">Pick the right service{' '}<em className="nl">for your trip.</em></h2></div>
          <p className="lead">Going one way, there and back, or need us for a few hours? Choose how you want to ride and we&apos;ll take care of the rest.</p>
        </div>
        <div className="fv rv">
          <div className="fc">
            {trips.map((t) => (
              <article className="fc__card" key={t.key}>
                <div className="fc__media">
                  <Image
                    src={unsplash(t.image.src, 1600)}
                    unoptimized={plainImage(t.image.src)}
                    alt={t.image.alt}
                    width={1344}
                    height={756}
                    sizes="(max-width:760px) 92vw, 33vw"
                    style={{ '--fp': t.image.focus || '50% 50%' } as React.CSSProperties}
                  />
                </div>
                <div className="fc__body">
                  <p className="fc__pax"><b>{t.badge.symbol}</b><span><TwoLines text={t.badge.label} /></span></p>
                  <div className="fc__text">
                    <h3>{t.title}</h3>
                    <p>{t.description}</p>
                  </div>
                </div>
                <div className="fc__best"><p>Best for</p><ul className="fc__tags">{t.bestFor.map((b) => <li key={b}>{b}</li>)}</ul></div>
                <div className="fc__cta"><RedBtn href={quote} data-trip={t.quoteValue}>Quote this trip</RedBtn></div>
              </article>
            ))}
          </div>
          <p className="fv__foot"><b>Not sure which service you need?</b>{' '}Tell us about your trip and we&apos;ll recommend the best option.{' '}<a href={quote}>Help me choose</a></p>
        </div>
      </div>
    </section>
  );
}
