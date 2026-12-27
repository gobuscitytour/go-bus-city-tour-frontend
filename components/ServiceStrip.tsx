/* Scroll-driven marquee of service names. The list is rendered twice (second copy aria-hidden)
   so site.js can loop it seamlessly. */
export default function ServiceStrip({ items, href }: { items: string[]; href: string }) {
  if (!items.length) return null;
  return (
    <section className="tq" aria-label="Our charter services">
      <ul className="tq__track">
        {items.map((name, i) => (
          <li key={'a' + i}><a href={href}>{name}</a><i aria-hidden="true">✶</i></li>
        ))}
        {items.map((name, i) => (
          <li key={'b' + i} aria-hidden="true"><a href={href} tabIndex={-1}>{name}</a><i aria-hidden="true">✶</i></li>
        ))}
      </ul>
    </section>
  );
}
