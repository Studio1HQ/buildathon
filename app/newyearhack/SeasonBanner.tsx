import { MARK } from "./Postcard";

/** The Studio1 season banner: a black ribbon hanging still from the top right, a cream band folded across it.
 *  Small screens get the short form (mark and year), since the wording would be too small to read. */
export function SeasonBanner() {
  return (
    <svg className="nyh-banner" viewBox="0 0 200 346" role="img" aria-label="Studio1 Season Edition 2027">
      <path d="M12 0H188V300L100 342L12 300Z" fill="#0d0a0b" />
      {/* the band's folded ends, then the band */}
      <path d="M0 184L12 202V180ZM200 184L188 202V180Z" fill="#b9ab97" />
      <path d="M12 190Q100 216 188 190V196Q100 224 12 196Z" fill="#000" opacity="0.55" />
      <path d="M0 128Q100 158 200 128V184Q100 214 0 184Z" fill="#f3e9dc" />
      <g className="nyh-banner-long">
        <path d={MARK} transform="translate(73 22) scale(0.3375)" fill="#f3e9dc" fillRule="evenodd" />
        <svg x="50" y="83" width="100" height="33.4" viewBox="190 0 479.3 160"><image href="/studio1-logo-on-dark.svg" width="669.3" height="160" /></svg>
        <path id="nyh-banner-arc" d="M0 163Q100 193 200 163" fill="none" />
        <text className="nyh-banner-band"><textPath href="#nyh-banner-arc" startOffset="50%" textAnchor="middle">Season Edition</textPath></text>
        <text className="nyh-banner-year" x="100" y="272" textAnchor="middle">2027</text>
      </g>
      <g className="nyh-banner-short">
        <path d={MARK} transform="translate(54 24) scale(0.575)" fill="#f3e9dc" fillRule="evenodd" />
        <path id="nyh-banner-arc2" d="M0 174Q100 204 200 174" fill="none" />
        <text className="nyh-banner-band"><textPath href="#nyh-banner-arc2" startOffset="50%" textAnchor="middle">2027</textPath></text>
      </g>
    </svg>
  );
}
