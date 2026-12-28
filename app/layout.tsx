import type { Metadata, Viewport } from 'next';
import { Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import SiteScripts from '@/components/SiteScripts';
import { getSettings } from '@/lib/api';
import { PUBLIC_API_URL, SITE_NAME, SITE_URL, telHref } from '@/lib/site';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import './globals.css';

/** Content hash of site.js: cache-busts /assets (served with a 7-day Cache-Control). */
const siteJsHash = () => createHash('sha1').update(readFileSync(join(process.cwd(), 'public/assets/js/site.js'))).digest('hex').slice(0, 10);
const SITE_JS_VERSION = siteJsHash();
/** `next dev` keeps this module loaded while site.js is edited, so there the hash is read on every request. */
const siteJsVersion = () => (process.env.NODE_ENV === 'development' ? siteJsHash() : SITE_JS_VERSION);

/* Google fonts through next/font (self-hosted, no layout shift). Satoshi is not on Google Fonts,
   so it keeps the static site's Fontshare stylesheet link. */
const serif = Instrument_Serif({ weight: '400', style: ['normal', 'italic'], subsets: ['latin'], display: 'swap', variable: '--font-instrument-serif' });
const mono = JetBrains_Mono({ weight: ['500', '700'], subsets: ['latin'], display: 'swap', variable: '--font-jetbrains-mono' });

const FAVICON =
  'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20128%20128%22%20role%3D%22img%22%20aria-label%3D%22GoBus%22%3E%20%20%3Ctitle%3EGoBus%3C%2Ftitle%3E%20%20%3Crect%20width%3D%22128%22%20height%3D%22128%22%20rx%3D%2230%22%20fill%3D%22%230A1F44%22%2F%3E%20%20%3Cg%20fill%3D%22%2341B6E6%22%3E%3Cpath%20d%3D%22M12%2050%20L42%2044%20L39%2051Z%22%2F%3E%3Cpath%20d%3D%22M16%2065%20L42%2061%20L39%2067Z%22%2F%3E%3Cpath%20d%3D%22M22%2080%20L42%2078%20L39%2084Z%22%2F%3E%3C%2Fg%3E%20%20%3Cg%20transform%3D%22translate%2813.6%200%29%20skewX%28-12%29%22%3E%3Ccircle%20cx%3D%2274%22%20cy%3D%2264%22%20r%3D%2234%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Ccircle%20cx%3D%2274%22%20cy%3D%2264%22%20r%3D%2226%22%20fill%3D%22%230A1F44%22%2F%3E%3C%2Fg%3E%20%20%3Cpath%20fill%3D%22%23E4002B%22%20d%3D%22M76.00%2C43.00%20L80.80%2C55.69%20L94.19%2C53.50%20L85.60%2C64.00%20L94.19%2C74.50%20L80.80%2C72.31%20L76.00%2C85.00%20L71.20%2C72.31%20L57.81%2C74.50%20L66.40%2C64.00%20L57.81%2C53.50%20L71.20%2C55.69Z%22%2F%3E%3C%2Fsvg%3E';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `Charter Bus Rental in Chicago | ${SITE_NAME}`, template: `%s | ${SITE_NAME}` },
  robots: 'index, follow, max-image-preview:large, max-snippet:-1',
  authors: [{ name: SITE_NAME }],
  icons: { icon: [{ url: FAVICON, type: 'image/svg+xml' }] },
  other: { 'geo.region': 'US-IL', 'geo.placename': 'Chicago' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0A1424',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  return (
    // The loader and site.js add classes to <html> (is-loading, js) before/after hydration.
    <html lang="en-US" className={`${serif.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap" rel="stylesheet" />
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body data-api={PUBLIC_API_URL} data-phone={settings.phone} data-tel={telHref(settings.phoneE164)} suppressHydrationWarning>
        {children}
        <SiteScripts version={siteJsVersion()} />
      </body>
    </html>
  );
}
