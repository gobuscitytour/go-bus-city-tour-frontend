import type { Settings } from '@/lib/types';
import type { Anchors } from '@/lib/site';
import Loader from './Loader';
import Header, { type NavPage } from './Header';
import Footer from './Footer';
import JsonLd from './JsonLd';

/* Page frame shared by every route: loader (with this page's hero image), custom scrollbar,
   skip link, header, <main>, footer. Same order as the static site's <body>. */
export default function Shell(props: {
  settings: Settings;
  anchors: Anchors;
  current: NavPage;
  /** Hero photo of this page; the loader frame shows it and then grows into the hero. */
  image?: string;
  /** Page class (the static site put it on <body>, e.g. "pg-about"). */
  pageClass?: string;
  /** schema.org JSON-LD for this page. */
  jsonLd?: object;
  children: React.ReactNode;
}) {
  const { settings, anchors, current, image, pageClass, jsonLd, children } = props;
  return (
    <>
      {jsonLd ? <JsonLd data={jsonLd} /> : null}
      <Loader image={image} />
      <div className="sbar" id="sbar" aria-hidden="true"><span className="sbar__thumb"></span></div>
      <a className="skip" href="#main">Skip to content</a>
      <Header anchors={anchors} current={current} />
      <main id="main" className={pageClass}>{children}</main>
      <Footer settings={settings} anchors={anchors} />
    </>
  );
}
