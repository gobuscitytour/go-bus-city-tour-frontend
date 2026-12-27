import type { AreasPayload } from '@/lib/types';
import { type Anchors, href, pad2, unsplash } from '@/lib/site';
import { RedBtn } from './icons';

const GO = (
  <svg className="wd__go" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
);

/** ["Cook","DuPage","Lake"] -> "Cook, DuPage and Lake" */
const joinAnd = (xs: string[]) => (xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + ' and ' + xs[xs.length - 1]);

/* "Where we drive": area cards (tapping a place pre-fills the quote's drop-off) + counties. */
export default function Areas({ data, anchors, eyebrow }: { data: AreasPayload; anchors: Anchors; eyebrow: string }) {
  if (!data.areas.length) return null;
  const quote = href(anchors, 'quote');
  return (
    <section className="section" id="where" aria-labelledby="where-title">
      <div className="wrap">
        <div className="section-head rv">
          <div><p className="eyebrow">{eyebrow}</p>
            <h2 id="where-title">Anywhere in Chicagoland,{' '}<em className="nl">door to door.</em></h2></div>
          <p className="lead">We serve the City of Chicago and the Chicagoland suburbs in {joinAnd(data.counties)} counties. Pick your area below, or add any address in our service area to your quote.</p>
        </div>
        <div className="wd rv">
          {data.areas.map((a) => (
            <article className="wd__card" key={a.slug}>
              <div className="wd__sign" style={{ '--img': `url('${unsplash(a.image, 640, 70)}')` } as React.CSSProperties}>
                <div className="wd__notch"><p className="wd__badge"><b>{pad2(a.places.length)}</b><span>areas</span></p></div>
                <h3>{a.title}{' '}<em>{a.titleEm}</em></h3>
                <p className="wd__desc">{a.description}</p>
                <div className="wd__tag"><p className="wd__label">{a.label}</p></div>
              </div>
              <ul className="wd__list">
                {a.places.map((p) => (
                  <li key={p.name}><a href={quote} data-drop={p.dropValue}><b>{p.name}</b>{GO}</a></li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="wd__area"><p>Counties we cover</p><ul>{data.counties.map((c) => <li key={c}>{c}</li>)}</ul></div>
        <p className="wd__note">Don&apos;t see your town? If it&apos;s in Chicagoland, we&apos;ll get you there. Just add the address to your quote.</p>
        <div className="wd__cta"><RedBtn href={quote}>Plan my trip</RedBtn></div>
      </div>
    </section>
  );
}
