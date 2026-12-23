import { MARK } from "./Postcard";

/** The Studio1 season banner: a black ribbon hanging still from the top right, a cream band wrapped round it. The logo, the
 *  band's words and the year share one width (32 to 168). Small screens get a shorter ribbon with the mark and the year,
 *  since the wording would be too small to read. */
export function SeasonBanner() {
  return (
    <svg className="nyh-banner" viewBox="0 0 200 330" role="img" aria-label="Studio1 Season Edition 2027">
      <defs>
        <linearGradient id="nyh-b-cloth"><stop offset="0" stopColor="#080607" /><stop offset="0.5" stopColor="#1b1617" /><stop offset="1" stopColor="#080607" /></linearGradient>
        <linearGradient id="nyh-b-shade" x2="0" y2="1"><stop offset="0" stopOpacity="0.6" /><stop offset="1" stopOpacity="0" /></linearGradient>
        <mask id="nyh-b-word"><image href="/studio1-logo-on-dark.svg" x="32" y="42" width="136" height="32.5" /></mask>
      </defs>
      <path className="nyh-banner-long" d="M14 0H186V328L100 302L14 328Z" fill="url(#nyh-b-cloth)" />
      <path className="nyh-banner-short" d="M14 0H186V262L100 234L14 262Z" fill="url(#nyh-b-cloth)" />
      {/* the band: its ends turned behind the ribbon, its shadow, its face */}
      <path d="M4 158L14 168V158ZM196 158L186 168V158Z" fill="#8f806c" />
      <path d="M14 158H186V172H14Z" fill="url(#nyh-b-shade)" />
      <path d="M4 110H196V158H4Z" fill="#f3e9dc" />
      <g className="nyh-banner-long">
        <path d={MARK} transform="translate(32 42) scale(0.2032)" fill="#f3e9dc" fillRule="evenodd" />
        <path d="M68 40H170V78H68Z" fill="#f3e9dc" mask="url(#nyh-b-word)" />
        <text className="nyh-banner-band" x="32" y="141" textLength="136">Season Edition</text>
        <text className="nyh-banner-year" x="31" y="252" textLength="137">2027</text>
      </g>
      <g className="nyh-banner-short">
        <path d={MARK} transform="translate(62 16) scale(0.475)" fill="#f3e9dc" fillRule="evenodd" />
        <text className="nyh-banner-band" x="100" y="150" textAnchor="middle">2027</text>
      </g>
    </svg>
  );
}
