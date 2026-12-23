/* Inline SVG icons shared by several sections (identical to the static site's markup). */

export const ArrowSvg = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

/** The round arrow badge inside every red button. */
export const BtnIc = () => (
  <span className="btn__ic" aria-hidden="true">
    <ArrowSvg />
  </span>
);

export const ArrowDownSvg = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 5v14M6 13l6 6 6-6" />
  </svg>
);

export const ChevronSvg = () => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M2 4l4 4 4-4" />
  </svg>
);

/** Red button link: <a class="btn btn--red"> with text + arrow badge. */
export function RedBtn({ href, children, ...rest }: { href: string; children: React.ReactNode } & Record<`data-${string}`, string>) {
  return (
    <a className="btn btn--red" href={href} {...rest}>
      <span className="btn__tx">{children}</span>
      <BtnIc />
    </a>
  );
}

const AVATARS = [
  'photo-1494790108377-be9c29b29330',
  'photo-1507003211169-0a1dd7228f2d',
  'photo-1438761681033-6461ffad8d80',
  'photo-1500648767791-00dcc994a43e',
];

/** Overlapping customer avatars ("Trusted by Chicago groups"). Tiny decorative images: plain <img>. */
export function Avatars() {
  return (
    <div className="cx__avs" aria-hidden="true">
      {AVATARS.map((id) => (
        <span key={id}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://images.unsplash.com/${id}?auto=format&fit=crop&crop=faces&w=96&h=96&q=70`}
            alt=""
            width={96}
            height={96}
            loading="lazy"
            decoding="async"
          />
        </span>
      ))}
      <span className="cx__more">+</span>
    </div>
  );
}
