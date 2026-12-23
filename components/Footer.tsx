import type { Settings } from '@/lib/types';
import { type Anchors, href, telHref } from '@/lib/site';

const SOCIAL: { key: keyof Settings['social']; label: string; icon: React.ReactNode }[] = [
  { key: 'instagram', label: 'Instagram', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" /></svg> },
  { key: 'facebook', label: 'Facebook', icon: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21z" /></svg> },
  { key: 'tiktok', label: 'TikTok', icon: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.8 5.8 0 1 0 5 5.7V9.1a7.4 7.4 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.3-1.6z" /></svg> },
  { key: 'youtube', label: 'YouTube', icon: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z" /></svg> },
  { key: 'linkedin', label: 'LinkedIn', icon: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.9 8.8H3.8V20h3.1zM5.3 3.5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6zM20.2 13.6c0-3-1.6-4.9-4.2-4.9a3.6 3.6 0 0 0-3.2 1.8V8.8H9.8V20h3.1v-5.8c0-1.6.6-2.7 2.1-2.7s1.9 1.2 1.9 2.8V20h3.3z" /></svg> },
  { key: 'x', label: 'X', icon: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.8 3h3.2l-7 8 8.2 10.9h-6.4l-5-6.6L5 21.9H1.8l7.5-8.6L1.4 3h6.6l4.5 6zm-1.1 17h1.8L7.1 4.8H5.2z" /></svg> },
];

/** "Michigan Ave & Monroe St, Chicago, IL 60603" -> street / "Chicago, IL 60603" on two lines. */
function addressLines(address: string) {
  const i = address.indexOf(', ');
  return i < 0 ? [address] : [address.slice(0, i), address.slice(i + 2)];
}

export default function Footer({ settings, anchors }: { settings: Settings; anchors: Anchors }) {
  const [street, city] = addressLines(settings.address);
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div className="foot__brand">
            <h2>Charter buses.{' '}<em className="nl">Chicago made easy.</em></h2>
            <p>From the airport curb to the stadium gate, one call moves your whole group.</p>
            <a className="foot__cta" href={href(anchors, 'quote')}>Get a free quote{' '}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg></a>
          </div>
          <nav aria-label="Charter services">
            <h3>Services</h3>
            <ul>
              <li><a href="/services/corporate">Corporate charters</a></li>
              <li><a href="/services/school-trips">School &amp; student trips</a></li>
              <li><a href="/services/weddings">Wedding shuttles</a></li>
              <li><a href="/services/airport-transfers">O&apos;Hare &amp; Midway transfers</a></li>
              <li><a href="/services/sports-teams">Sports team buses</a></li>
            </ul>
          </nav>
          <nav aria-label="Company">
            <h3>Explore</h3>
            <ul>
              <li><a href={href(anchors, 'fleet')}>Trip options</a></li>
              <li><a href={href(anchors, 'where')}>Where we drive</a></li>
              <li hidden><a href={href(anchors, 'tour')}>Chicago City Tour</a></li>
              <li><a href="/about">About us</a></li>
              <li><a href="/blog">Blog &amp; guides</a></li>
              <li><a href={href(anchors, 'faq')}>Common questions</a></li>
            </ul>
          </nav>
          <div className="foot__col">
            <h3>Get in touch</h3>
            <address>
              <a href={telHref(settings.phoneE164)}>{settings.phone}</a>{' '}
              <a href={`mailto:${settings.email}`}>{settings.email}</a>{' '}
              <span>{street}{city ? <><br />{city}</> : null}</span>
            </address>
          </div>
          <div className="foot__social">
            <div className="foot__soc">
              <p>Follow the ride</p>
              <ul>
                {SOCIAL.map(({ key, label, icon }) => {
                  const url = settings.social?.[key];
                  return (
                    <li key={key}>
                      <a href={url || '#'} aria-label={`GoBus on ${label}`} {...(url ? { target: '_blank', rel: 'noopener' } : {})}>{icon}</a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
        <span className="foot__big gbl" role="img" aria-label="Go Bus City Travel"></span>
        <div className="legal">
          <span>©{' '}<span id="yr">{year}</span>{' '}Go Bus City Travel. Charter and private bus service in Chicago, IL.</span>
          <nav aria-label="Legal">
            <a href="#">Privacy Policy</a>{' '}
            <a href="#">Terms of Service</a>{' '}
            <a className="legal__top" href={href(anchors, 'home')}>Back to the first stop<span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M6 11l6-6 6 6" /></svg></span></a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
