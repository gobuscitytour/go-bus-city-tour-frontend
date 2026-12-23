import { type Anchors, href } from '@/lib/site';

/* "How booking works": four steps, static content. */
export default function Ride({ anchors }: { anchors: Anchors }) {
  return (
    <section className="section section--join ride" aria-labelledby="how-title">
      <div className="wrap">
        <div className="section-head rv">
          <div><p className="eyebrow">How booking works</p>
          <h2 id="how-title">Four stops from quote{" "}<em className="nl">to curbside.</em></h2></div>
          <p className="lead">No back-and-forth. Share your trip once and we take it from there.</p>
        </div>
        <ol className="rt rv">
            <li className="rt__stop"><p className="rt__tl"><span><mark>Stop</mark></span></p><span className="rt__dot"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12 20 4l-4 16-4-7-8-1Z" /><path d="m12 13 8-9" /></svg></span><div className="rt__txt"><h3>Send your trip</h3><p className="rt__p">Date, pickup and drop-off, and how many people are riding.</p></div><span className="rt__br"><b>01</b></span></li>
            <li className="rt__stop"><p className="rt__tl"><span><mark>Stop</mark></span></p><span className="rt__dot"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3h9l3 3v15H6z" /><path d="M9 11h6M9 15h6M9 7h3" /></svg></span><div className="rt__txt"><h3>Get your quote</h3><p className="rt__p">We reply with the right vehicle, availability and one clear price.</p></div><span className="rt__br"><b>02</b></span></li>
            <li className="rt__stop"><p className="rt__tl"><span><mark>Stop</mark></span></p><span className="rt__dot"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /><path d="m9 15 2 2 4-4" /></svg></span><div className="rt__txt"><h3>Confirm your date</h3><p className="rt__p">We lock in your coach and driver, and confirm the schedule.</p></div><span className="rt__br"><b>03</b></span></li>
            <li className="rt__stop"><p className="rt__tl"><span><mark>Stop</mark></span></p><span className="rt__dot"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 16V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v10" /><path d="M4 16h16v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM4 11h16M8 19v1.5M16 19v1.5" /></svg></span><div className="rt__txt"><h3>Ride</h3><p className="rt__p">Your coach arrives on time, spotless and ready. We handle the rest.</p></div><span className="rt__br"><b>04</b></span></li>
        </ol>
        <div className="rt__cta"><a className="btn btn--red" href={href(anchors, 'quote')}><span className="btn__tx">Request a quote</span><span className="btn__ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8 7h9v9" /></svg></span></a></div>
      </div>
    </section>

  );
}
