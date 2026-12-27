import Image from 'next/image';
import type { Review } from '@/lib/types';
import { inlineHtml, pad2, plainImage, unsplash } from '@/lib/site';
import { Avatars } from './icons';

/* Reviews carousel (auto-advance + arrows in site.js). The first slide is visible, the rest hidden. */
export default function Reviews({ reviews }: { reviews: Review[] }) {
  const n = reviews.length;
  if (!n) return null;
  return (
    <section className="section section--join reviews" id="reviews" aria-labelledby="tst-title">
      <div className="reviews__panel">
        <div className="reviews__bg" aria-hidden="true"></div>
        <div className="wrap">
          <div className="section-head rv">
            <div><p className="eyebrow">What riders say</p>
              <h2 id="tst-title">Groups that ride{' '}<em className="nl">with us.</em></h2></div>
            <p className="lead">Teams, couples, schools and planners who trusted GoBus with their people.</p>
          </div>
          <div className="cx rv" aria-roledescription="carousel" aria-label="Customer reviews">
            <div className="cx__side">
              <div className="cx__nav">
                <span className="cx__count" aria-live="polite"><b suppressHydrationWarning>01</b>{' '}/ {pad2(n)}</span>
              </div>
            </div>
            <div className="cx__stage">
              {reviews.map((r, i) => (
                <figure
                  key={r._id || i}
                  className={i === 0 ? 'cx__slide is-on' : 'cx__slide'}
                  hidden={i !== 0}
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${n}`}
                >
                  <div className="cx__pic">
                    <Image
                      src={unsplash(r.image.src, 2400)}
                      unoptimized={plainImage(r.image.src)}
                      alt={r.image.alt}
                      width={1600}
                      height={1067}
                      sizes="(max-width:760px) 92vw, 70vw"
                      style={{ '--fp': r.image.focus || '50% 50%' } as React.CSSProperties}
                    />
                  </div>
                  <blockquote dangerouslySetInnerHTML={{ __html: `“${inlineHtml(r.quoteHtml)}”` }} />
                  <figcaption><b>{r.author}</b><span>{r.context}</span></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
        <div className="reviews__trust">
          <div className="cx__trust">
            <p>Trusted by Chicago <b>groups</b></p>
            <Avatars />
            <div className="cx__rate"><span aria-hidden="true">★★★★★</span>{' '}5.0 average rating</div>
          </div>
        </div>
        <div className="reviews__notch reviews__notch--l"><button className="cx__btn" type="button" data-dir="-1" aria-label="Previous review"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg></button></div>
        <div className="reviews__notch reviews__notch--r"><button className="cx__btn" type="button" data-dir="1" aria-label="Next review"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg></button></div>
      </div>
    </section>
  );
}
