import type { Service } from '@/lib/types';
import { type Anchors, href } from '@/lib/site';
import { ArrowSvg, BtnIc } from './icons';

/* Fixed header with the Services and Our Story dropdowns and the mobile menu. Behaviour lives in public/assets/js/site.js.
   Pages are linked with plain <a> (full page loads) so each page gets its own loader animation,
   exactly like the static site. */

export type NavPage = 'home' | 'services' | 'pricing' | 'blog' | 'about' | 'contact' | null;

/* Menu tab with a dropdown. With a mouse it opens on hover and a click goes to `link`;
   on touch screens and in the mobile menu a tap opens it (site.js). */
function Drop({ id, label, link, mark, open, small, children }: {
  id: string; label: string; link: string; mark?: 'page' | 'true'; open: boolean; small?: boolean; children: React.ReactNode;
}) {
  if (!open) return <li><a href={link} aria-current={mark}>{label}</a></li>;
  return (
    <li className="nav__drop">
      <a href={link} aria-current={mark} aria-expanded="false" aria-controls={id}>
        {label}{' '}
        <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M2 4l4 4 4-4" /></svg>
      </a>
      <div className={small ? 'nav__menu nav__menu--sm' : 'nav__menu'} id={id}>{children}</div>
    </li>
  );
}

export default function Header({ anchors, current, menu }: { anchors: Anchors; current: NavPage; menu: Service[] }) {
  const mark = (p: NavPage) => (current === p ? ('page' as const) : undefined);
  return (
    <header className="header" id="nav">
      <div className="wrap nav__bar">
        <a className="nav__logo" href={href(anchors, 'home')} aria-label="Go Bus City Travel — home">
          <span className="logo gbl" role="img" aria-label="Go Bus City Travel"></span>
        </a>

        <nav className="nav__main" data-lenis-prevent="" aria-label="Primary">
          <ul className="nav__links" id="menu">
            <li><a href={href(anchors, 'home')}>Home</a></li>
            <Drop id="svc-menu" label="Services" link="/services" mark={mark('services')} open={menu.length > 0}>
              {menu.map((s) => (
                <a key={s.slug} href={`/services/${s.slug}`}><b>{s.menu?.label || s.title}</b><span>{s.menu?.note}</span></a>
              ))}
              <a className="nav__all" href="/services"><b>View all services</b><ArrowSvg /></a>
            </Drop>
            <li><a href="/pricing" aria-current={mark('pricing')}>Pricing</a></li>
            <Drop id="about-menu" label="Our Story" link="/about" mark={mark('about') ?? (current === 'blog' ? 'true' : undefined)} open small>
              {/* <a href="/about"><b>About Us</b><span>Who we are and how we drive</span></a> */}
              <a href="/blog"><b>Blog</b><span>Tips and guides for group trips</span></a>
            </Drop>
            <li><a href={href(anchors, 'faq')}>FAQ</a></li>
            <li><a href="/contact#contact" aria-current={mark('contact')}>Contact</a></li>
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
