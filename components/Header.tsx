import type { Service } from '@/lib/types';
import { type Anchors, href } from '@/lib/site';
import { BtnIc } from './icons';

/* Fixed header with the services dropdown and mobile menu. Behaviour lives in public/assets/js/site.js.
   Pages are linked with plain <a> (full page loads) so each page gets its own loader animation,
   exactly like the static site. */

export type NavPage = 'home' | 'services' | 'blog' | 'about' | 'contact' | null;

export default function Header({ anchors, current, menu }: { anchors: Anchors; current: NavPage; menu: Service[] }) {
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
            {/* Kept in the page even when empty: site.js expects it. */}
            <li className="nav__drop" style={menu.length ? undefined : { display: 'none' }}>
              <button type="button" aria-expanded="false" aria-controls="svc-menu">
                Charter &amp; Private Bus{' '}
                <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M2 4l4 4 4-4" /></svg>
              </button>
              <div className="nav__menu" id="svc-menu">
                {menu.map((s) => (
                  <a key={s.slug} href={`/services/${s.slug}`}><b>{s.menu?.label || s.title}</b><span>{s.menu?.note}</span></a>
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
