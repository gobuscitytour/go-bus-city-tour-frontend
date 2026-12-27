import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/* Full-screen loader. Its photo frame grows into the page hero, so it shows the page's own
   hero image (`image`). The script is inlined (read once at build) so it runs before first paint. */
const LOADER_JS = readFileSync(join(process.cwd(), 'public/assets/js/loader.js'), 'utf8');
const NOSCRIPT = '<style>.loader{display:none}html.is-loading,html.is-loading body{overflow:auto}</style>';

export default function Loader({ image = '/assets/img/hero.jpg' }: { image?: string }) {
  return (
    <>
      <div className="loader" id="loader" role="status" aria-label="Loading Go Bus City Travel">
        <div className="lz">
          <div className="lz__top">
            <span className="logo gbl lz__logo" aria-hidden="true"></span>
            <span className="lz__tag">
              Charter &amp; private bus<br />Chicago, Illinois
            </span>
          </div>
          <div className="lz__stage">
            <span className="lz__word lz__word--l" aria-hidden="true">Chicago</span>
            <div className="lz__frame" id="lzFrame" aria-hidden="true">
              {/* eslint-disable @next/next/no-img-element -- the loader needs these immediately, untouched */}
              <span className="lz__fill"><img src={image} alt="" decoding="async" /></span>{' '}
              <span className="lz__pics" suppressHydrationWarning>
                <img className="lz__img" src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=900&q=70" alt="" decoding="async" />{' '}
                <img className="lz__img" src="https://images.unsplash.com/photo-1494522358652-f30e61a60313?auto=format&fit=crop&w=900&q=70" alt="" decoding="async" />{' '}
                <img className="lz__img" src="https://images.unsplash.com/photo-1494522855154-9297ac14b55f?auto=format&fit=crop&w=900&q=70" alt="" decoding="async" />{' '}
                <img className="lz__img lz__img--hero" src={image} alt="" decoding="async" />{' '}
                <span className="lz__shade"></span>
              </span>{' '}
              {/* eslint-enable @next/next/no-img-element */}
              <span className="lz__notch lz__notch--tl"><span className="lz__chip">Next stop</span></span>{' '}
              <span className="lz__notch lz__notch--br">
                <span className="lz__count">
                  <b id="loaderPct" suppressHydrationWarning>00</b>
                  <i>%</i>
                </span>
              </span>
            </div>
            <span className="lz__word lz__word--r" aria-hidden="true"><em>driven.</em></span>
          </div>
          <div className="lz__foot">
            <span className="lz__hint">Loading</span>
            <span className="lz__bar" aria-hidden="true"><b id="loaderFill" suppressHydrationWarning></b></span>
            <span className="lz__hint">Est. Chicago</span>
          </div>
        </div>
      </div>
      <noscript dangerouslySetInnerHTML={{ __html: NOSCRIPT }} />
      <script dangerouslySetInnerHTML={{ __html: LOADER_JS }} />
    </>
  );
}
