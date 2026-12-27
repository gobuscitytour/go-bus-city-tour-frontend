import { Fragment } from 'react';
import { HeroTrust } from './Hero';
import { ArrowDownSvg } from './icons';
import { inlineHtml } from '@/lib/site';

/* Notched sub-page hero (tools/build_pages.py `hero()`): breadcrumb, H1, lead, trust badge and
   the red count pill + scroll-down notch. `image` is the page's own background photo; pass the
   same image to <Loader> so the loader frame grows into it. */
export default function PageHero(props: {
  crumbs: { label: string; href?: string }[];
  /** HTML allowed: <em> for the italic accent. */
  title: string;
  lead: string;
  pill: [string, string];
  down: string;
  downLabel: string;
  image?: string;
}) {
  const { crumbs, title, lead, pill, down, downLabel, image } = props;
  const [pillTop, pillSub] = pill;
  const [sub1, sub2] = pillSub.split('\n');
  return (
    <section className="hero hero--page" id="home" aria-labelledby="hero-title">
      <div className="hero__panel">
        <div
          className="hero__bg"
          role="img"
          aria-label="GoBus charter coach in downtown Chicago"
          style={image ? { backgroundImage: `url('${image}')`, backgroundPosition: '50% 50%' } : undefined}
        ></div>
        <div className="hero__shade"></div>
        <div className="wrap hero__clean rv">
          <div className="hero__copy" data-parallax-fade="">
            <nav className="pg__crumb" aria-label="Breadcrumb">
              <a href="/">Home</a>
              {crumbs.map((c, i) => (
                <Fragment key={i}>
                  <span aria-hidden="true">/</span>
                  {c.href ? <a href={c.href}>{c.label}</a> : c.label}
                </Fragment>
              ))}
            </nav>
            <h1 id="hero-title" dangerouslySetInnerHTML={{ __html: inlineHtml(title) }} />
            <p className="hero__lead">{lead}</p>
          </div>
        </div>
        <HeroTrust />
        <div className="hero__more pg__more">
          {pillTop === '0' ? null : <p className="pg__count"><b>{pillTop}</b><span>{sub1}{sub2 ? <><br />{sub2}</> : null}</span></p>}
          <a className="hero__down" href={`#${down}`} aria-label={downLabel}><ArrowDownSvg /></a>
        </div>
      </div>
    </section>
  );
}
