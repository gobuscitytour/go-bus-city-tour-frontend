import Image from 'next/image';
import type { Settings } from '@/lib/types';
import { type Anchors, href, telHref } from '@/lib/site';

export default function About({ anchors, settings }: { anchors: Anchors; settings: Settings }) {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="wrap about">
        <div className="about__img rv">
          <span className="about__ph"><Image src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=2400&q=85" sizes="(max-width:1100px) 92vw, 50vw" alt="Aerial view of the Chicago skyline along Lake Michigan" width={1536} height={1920} /></span>
          <div className="about__notch"><div className="about__badge"><div><b>Chicago born,{" "}<em>Chicago driven</em></b><span>Drivers who know the city's streets</span></div></div></div>
        </div>
        <div className="about__text rv">
          <p className="eyebrow">About Go Bus City Travel</p>
          <h2 id="about-title">A Chicago bus company,{" "}<em className="nl">built on trust.</em></h2>
          <p className="lead">Go Bus City Travel provides charter and private bus service across Chicago, with professional drivers, clean vehicles and clear pricing. In April 2027 we launch the Chicago City Tour.</p>
          <p className="lead">[Add your story here: when you started, who you serve, and what makes you different.]</p>
          <ul className="ab__vals">
            <li><span className="ab__ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="2.2" /><path d="M12 14.2V21M9.9 11.3 3.4 9.6M14.1 11.3l6.5-1.7" /></svg></span><b>Professional drivers</b><p>Experienced, courteous and familiar with Chicago traffic, venues and airports.</p></li>
            <li><span className="ab__ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="13" rx="2.5" /><path d="M4 11h16M7.5 20v-3M16.5 20v-3" /><circle cx="8" cy="14" r=".6" fill="currentColor" /><circle cx="16" cy="14" r=".6" fill="currentColor" /></svg></span><b>Clean, modern vehicles</b><p>Spotless coaches and vans, prepared before every trip.</p></li>
            <li><span className="ab__ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 12.5 11 5h7.5a1 1 0 0 1 1 1v7.5L12 21a1.4 1.4 0 0 1-2 0l-6.5-6.5a1.4 1.4 0 0 1 0-2Z" /><circle cx="15.5" cy="8.5" r="1.3" /></svg></span><b>Clear pricing</b><p>One straightforward quote for your trip, with no surprise add-ons.</p></li>
          </ul>
          <div className="ab__cta"><a className="btn btn--red" href={href(anchors, 'quote')}><span className="btn__tx">Get a free quote</span><span className="btn__ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8 7h9v9" /></svg></span></a><a className="ab__call" href={telHref(settings.phoneE164)}><small>Or call us</small>{settings.phone}</a></div>
        </div>
      </div>
    </section>

  );
}
