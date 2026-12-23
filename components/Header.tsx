import { type Anchors, href } from '@/lib/site';
import { BtnIc } from './icons';

/* Fixed header with the services dropdown and mobile menu. Behaviour lives in public/assets/js/site.js.
   Pages are linked with plain <a> (full page loads) so each page gets its own loader animation,
   exactly like the static site. */

const DROPDOWN = [
  ['corporate', 'Corporate & events', 'Shuttles, conferences, outings'],
  ['school-trips', 'School & student trips', 'Field trips, college tours'],
  ['weddings', 'Wedding shuttles', 'Ceremony, reception, hotels'],
  ['airport-transfers', 'Airport transfers', "O'Hare & Midway groups"],
  ['sports-teams', 'Sports teams', 'Games and tournaments'],
  ['group-tours', 'Private group tours', 'Your own sightseeing day'],
] as const;

export type NavPage = 'home' | 'services' | 'blog' | 'about' | 'contact' | null;

export default function Header({ anchors, current }: { anchors: Anchors; current: NavPage }) {
  const cur = (p: NavPage) => (current === p && p !== 'home' ? ({ 'aria-current': 'page' } as const) : {});
  return (
    <header className="header" id="nav">
      <div className="wrap nav__bar">
        <a className="nav__logo" href={href(anchors, 'home')} aria-label="Go Bus City Travel — home">
          <span className="logo gbl" role="img" aria-label="Go Bus City Travel"></span>
        </a>

        <nav className="nav__main" data-lenis-prevent="" aria-label="Primary">
          <ul className="nav__links" id="menu">
            <li><a href={href(anchors, 'home')}>Home</a></li>
            <li className="nav__drop">
              <button type="button" aria-expanded="false" aria-controls="svc-menu">
                Charter &amp; Private Bus{' '}
                <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M2 4l4 4 4-4" /></svg>
              </button>
              <div className="nav__menu" id="svc-menu">
                {DROPDOWN.map(([slug, b, s]) => (
                  <a key={slug} href={`/services/${slug}`}><b>{b}</b><span>{s}</span></a>
                ))}
              </div>
            </li>
            <li><a href="/services" {...cur('services')}>Services</a></li>
            <li><a href="/blog" {...cur('blog')}>Blog</a></li>
            <li><a href="/about" {...cur('about')}>About Us</a></li>
            <li><a href={href(anchors, 'faq')}>FAQ</a></li>
            <li><a href="/contact#contact" {...cur('contact')}>Contact</a></li>
          </ul>
        </nav>

        <div className="nav__right">
          <a className="btn btn--red" href={href(anchors, 'quote')}><span className="btn__tx">Get a free quote</span><BtnIc /></a>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-controls="menu" aria-label="Open menu"><span></span><span></span><span></span></button>
        </div>
      </div>
    </header>
  );
}
