'use client';

import { useEffect } from 'react';

/* Loads public/assets/js/site.js (the static site's interaction script) once, AFTER React has
   hydrated the page. site.js mutates the DOM (calendar days, dropdown popups, carousel state…);
   running it post-hydration means React never sees those changes as hydration mismatches.
   Pages are linked with plain <a> (full page loads, each with its own loader animation), so the
   script initialises once per page and never needs re-running on client-side navigation. */
export default function SiteScripts({ version }: { version: string }) {
  useEffect(() => {
    if (document.getElementById('gb-site-js')) return;
    const s = document.createElement('script');
    s.id = 'gb-site-js';
    s.src = `/assets/js/site.js?v=${version}`;
    s.async = true;
    document.body.appendChild(s);
  }, [version]);
  return null;
}
