import type { Settings } from '@/lib/types';
import { inlineHtml } from '@/lib/site';
import HeroQuoteCard from './HeroQuoteCard';
import { ArrowDownSvg, Avatars } from './icons';

/** "Trusted by Chicago groups" badge, shared with the page heroes. */
export function HeroTrust() {
  return (
    <div className="hero__trust">
      <div className="hero__badge">
        <Avatars />
        <div><b>Trusted by Chicago{' '}<em>groups</em></b><span><i aria-hidden="true">★★★★★</i>{' '}5.0 average rating</span></div>
      </div>
    </div>
  );
}

/* Home hero: title and lead from Settings, the quote card, trust badge. The photo is the CSS
   background of .hero__bg (/assets/img/hero.jpg, preloaded by the home page). */
export default function Hero({ settings }: { settings: Settings }) {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__panel">
        <div className="hero__bg" role="img" aria-label="GoBus charter coach in downtown Chicago"></div>
        <div className="hero__shade"></div>
        <div className="wrap hero__clean rv">
          <div className="hero__copy" data-parallax-fade="">
            <p className="hero__kw">Charter bus rental in Chicago</p>
            <h1 id="hero-title" dangerouslySetInnerHTML={{ __html: inlineHtml(settings.heroTitle) }} />
            <p className="hero__lead">{settings.heroLead}</p>
          </div>
        </div>
        <HeroQuoteCard />
        <HeroTrust />
        <div className="hero__more"><a className="hero__down" href="#fleet" aria-label="Scroll to trip options"><ArrowDownSvg /></a></div>
      </div>
    </section>
  );
}
