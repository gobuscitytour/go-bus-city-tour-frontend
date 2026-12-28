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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `Charter Bus Rental in Chicago | ${SITE_NAME}`, template: `%s | ${SITE_NAME}` },
  robots: 'index, follow, max-image-preview:large, max-snippet:-1',
  authors: [{ name: SITE_NAME }],
  // Real files (not data: URLs), so Google can show the icon in search results.
  icons: {
    icon: [{ url: '/favicon.ico', sizes: '48x48' }, { url: '/favicon.svg', type: 'image/svg+xml' }],
    apple: '/apple-touch-icon.png',
  },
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
