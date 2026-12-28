import Image from 'next/image';
import defaultAbout from '@/data/default-about.json';
import type { Settings } from '@/lib/types';
import { type Anchors, href, plainImage, telHref, unsplash } from '@/lib/site';

/* Photo and text come from the admin (About section). The icons repeat in this order. */
const ICONS = [
  <svg key="0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="2.2" /><path d="M12 14.2V21M9.9 11.3 3.4 9.6M14.1 11.3l6.5-1.7" /></svg>,
  <svg key="1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="13" rx="2.5" /><path d="M4 11h16M7.5 20v-3M16.5 20v-3" /><circle cx="8" cy="14" r=".6" fill="currentColor" /><circle cx="16" cy="14" r=".6" fill="currentColor" /></svg>,
  <svg key="2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 12.5 11 5h7.5a1 1 0 0 1 1 1v7.5L12 21a1.4 1.4 0 0 1-2 0l-6.5-6.5a1.4 1.4 0 0 1 0-2Z" /><circle cx="15.5" cy="8.5" r="1.3" /></svg>,
];

export default function About({ anchors, settings }: { anchors: Anchors; settings: Settings }) {
  // The default is only for settings saved or cached before this section became editable
  const about = settings.about ?? defaultAbout;
  const { image, badgeTitle, badgeEm, badgeText, eyebrow, title, titleEm, points = [] } = about;
  const src = image?.src || '';
  const paragraphs = (about.text || '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="wrap about">
        <div className="about__img rv">
          <span className="about__ph"><Image src={unsplash(src, 2400, 85)} unoptimized={plainImage(src)} sizes="(max-width:1100px) 92vw, 50vw" alt={image?.alt || ''} width={1536} height={1920} style={{ objectPosition: image?.focus || '50% 50%' }} /></span>
          {badgeTitle || badgeEm || badgeText ? (
            <div className="about__notch"><div className="about__badge"><div><b>{badgeTitle}{" "}{badgeEm ? <em>{badgeEm}</em> : null}</b>{badgeText ? <span>{badgeText}</span> : null}</div></div></div>
          ) : null}
        </div>
        <div className="about__text rv">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h2 id="about-title">{title}{" "}{titleEm ? <em className="nl">{titleEm}</em> : null}</h2>
          {paragraphs.map((p, i) => <p className="lead" key={i}>{p}</p>)}
          {points.length ? (
            <ul className="ab__vals">
              {points.map((p, i) => (
                <li key={i}><span className="ab__ic" aria-hidden="true">{ICONS[i % ICONS.length]}</span><b>{p.title}</b>{p.text ? <p>{p.text}</p> : null}</li>
              ))}
            </ul>
          ) : null}
          <div className="ab__cta"><a className="btn btn--red" href={href(anchors, 'quote')}><span className="btn__tx">Get a free quote</span><span className="btn__ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8 7h9v9" /></svg></span></a><a className="ab__call" href={telHref(settings.phoneE164)}><small>Or call us</small>{settings.phone}</a></div>
        </div>
      </div>
    </section>

  );
}
