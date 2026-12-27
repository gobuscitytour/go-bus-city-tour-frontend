import type { Faq as FaqItem } from '@/lib/types';
import { type Anchors, href, pad2 } from '@/lib/site';

/* FAQ accordion (one open at a time, "Show more questions" after 5: site.js). */
export default function Faq({ faqs, anchors }: { faqs: FaqItem[]; anchors: Anchors }) {
  if (!faqs.length) return null;
  return (
    <section className="section bg-white" id="faq" aria-labelledby="faq-title">
      <div className="wrap faq">
        <div className="faq__side rv">
          <div>
            <p className="eyebrow">Charter bus FAQ</p>
            <h2 id="faq-title">Chicago charter buses,{' '}<em className="nl">answered.</em></h2>
            <p className="lead">Quick answers on pricing, bus sizes, airport transfers and the Chicago City Tour.</p>
          </div>
          <div className="faq__cta"><a className="btn btn--red" href={href(anchors, 'quote')}><span className="btn__tx">Request a quote</span><span className="btn__ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8 7h9v9" /></svg></span></a></div>
        </div>

        <div className="faq__list rv" id="faqList">
          {faqs.map((f, i) => (
            <details key={f._id || i} name="faq" open={i === 0}>
              <summary><i>{pad2(i + 1)}</i>{f.question}</summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </div>
        <div className="faq__more"><button className="btn btn--red" type="button" aria-expanded="false" aria-controls="faqList"><span className="btn__tx">Show more questions</span><span className="btn__ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></span></button></div>
      </div>
    </section>
  );
}
