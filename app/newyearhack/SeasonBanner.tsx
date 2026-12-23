import { MARK } from "./Postcard";

/** The Studio1 season banner: a black swallowtail ribbon hanging still from the top right, a cream band folded across it.
 *  Small screens get the short form (mark and year), since the wording would be too small to read. */
export function SeasonBanner() {
  return (
    <svg className="nyh-banner" viewBox="0 0 200 292" role="img" aria-label="Studio1 Season Edition 2027">
      <path d="M12 0H188V290L100 258L12 290Z" fill="#0d0a0b" />
      {/* a stitched edge, then the band's folded ends and the band */}
      <path d="M19 0V279.5L100 250L181 279.5V0" fill="none" stroke="#f3e9dc" strokeOpacity="0.3" />
      <path d="M0 144L12 160V144ZM200 144L188 160V144Z" fill="#a99a86" />
      <path d="M0 96H200V144H0Z" fill="#f3e9dc" />
      <g className="nyh-banner-long">
        {/* the Studio1 logo on one line */}
        <path d={MARK} transform="translate(33 37) scale(0.2)" fill="#f3e9dc" fillRule="evenodd" />
        <svg x="71.1" y="37" width="95.9" height="32" viewBox="190 0 479.3 160"><image href="/studio1-logo-on-dark.svg" width="669.3" height="160" /></svg>
        <text className="nyh-banner-band" x="100" y="128.5" textAnchor="middle">Season Edition</text>
        <text className="nyh-banner-year" x="99" y="221" textAnchor="middle">2027</text>
      </g>
      <g className="nyh-banner-short">
        <path d={MARK} transform="translate(64 14) scale(0.45)" fill="#f3e9dc" fillRule="evenodd" />
        <text className="nyh-banner-band" x="100" y="135.5" textAnchor="middle">2027</text>
      </g>
    </svg>
  );
}
