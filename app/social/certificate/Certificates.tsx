// Buildathon 2026 certificates, A4 landscape (1754 x 1240, exported at 2x), rendered by /social.
// They keep the Studio1 certificate (studio 1/certificate): Geist type, Cedarville Cursive name,
// the engraved Studio1 CERTIFIED emblem and the verification QR. Two settings:
//   ?asset=cert-participant-badge     white, with the glass bricks of the "I'm participating" badge (/badge)
//   ?asset=cert-participant-contour   the orange contour look of the social posters
// Exports live in /assets/certificate.

import { Geist, Cedarville_Cursive } from "next/font/google";
import { Wordmark } from "@/components/Logo";
import { PALETTE } from "@/components/Voxel";
import { LOGO_OUTER } from "./brand-paths";
import { CERT_QR } from "./qr-sample";
import qrcode from "qrcode-generator";
import "./certificate.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const script = Cedarville_Cursive({ subsets: ["latin"], weight: "400", variable: "--font-script" });

/** `url` is what the QR opens: the certificate's verification page. Without it the sample QR is drawn. */
export type CertData = { name: string; id: string; issued: string; url?: string };

const SAMPLE: CertData = { name: "Souradeep Pradhan", id: "S1-2026-0007", issued: "26 December 2026" };

/* The CERTIFIED seal, drawn as a rubber stamp: scalloped rim, double rings, the words set round the
   band, the Studio1 mark in the centre disc and a notched ribbon below. Only the ink is drawn, so the
   paper shows through on any background. A little speckle wears the ink like a real impression. */
function scallop(cx: number, cy: number, r: number, amp: number, lobes: number) {
  let d = "";
  for (let i = 0; i <= 720; i++) {
    const t = (i / 720) * Math.PI * 2;
    const rr = r + amp * Math.cos(lobes * t);
    d += `${i ? "L" : "M"}${(cx + rr * Math.sin(t)).toFixed(2)} ${(cy - rr * Math.cos(t)).toFixed(2)}`;
  }
  return d + "Z";
}
const RIM = scallop(100, 100, 92, 3.2, 28);

function Seal({ id, ink }: { id: string; ink: string }) {
  return (
    <svg className="bc-seal" viewBox="0 0 200 250" role="img" aria-label="Studio1 Certified, Buildathon 2026">
      <defs>
        <path id={`${id}-top`} d="M 37 100 A 63 63 0 0 1 163 100" />
        <path id={`${id}-bot`} d="M 26.5 100 A 73.5 73.5 0 0 0 173.5 100" />
        <mask id={`${id}-rim`}>
          <path d={RIM} fill="#fff" />
          <circle cx="100" cy="100" r="82" fill="#000" />
        </mask>
        <mask id={`${id}-disc`}>
          <circle cx="100" cy="100" r="53" fill="#fff" />
          <circle cx="100" cy="100" r="49.5" fill="none" stroke="#000" strokeWidth="1.4" />
          <g transform="translate(100 100) scale(0.36) translate(-80 -80)">
            <path fillRule="evenodd" d={LOGO_OUTER} fill="#000" />
          </g>
        </mask>
        {/* The ribbon runs behind the seal: the scallops sit over it with a thin paper gap round each lobe. */}
        <mask id={`${id}-ribbon`}>
          <rect width="200" height="250" fill="#fff" />
          <path d={RIM} fill="#000" stroke="#000" strokeWidth="7" strokeLinejoin="round" />
        </mask>
        <filter id={`${id}-wear`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="low" />
          <feColorMatrix in="low" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.5 0.62" result="density" />
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="9" result="fine" />
          <feColorMatrix in="fine" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -60 47" result="flecks" />
          <feComposite in="density" in2="flecks" operator="in" result="ink" />
          <feComposite in="SourceGraphic" in2="ink" operator="in" />
        </filter>
      </defs>
      <g filter={`url(#${id}-wear)`} fill={ink}>
        <g mask={`url(#${id}-ribbon)`}>
          <path d="M48 140 H152 V248 L100 222 L48 248 Z" />
        </g>
        <rect width="200" height="250" mask={`url(#${id}-rim)`} />
        <circle cx="100" cy="100" r="78" fill="none" stroke={ink} strokeWidth="2.8" />
        <circle cx="100" cy="100" r="58" fill="none" stroke={ink} strokeWidth="2.8" />
        <text className="bc-seal-word" fontSize="14.5" letterSpacing="2.4">
          <textPath href={`#${id}-top`} startOffset="50%" textAnchor="middle">
            STUDIO1 CERTIFIED
          </textPath>
        </text>
        <text className="bc-seal-word" fontSize="14.5" letterSpacing="2.4">
          <textPath href={`#${id}-bot`} startOffset="50%" textAnchor="middle">
            BUILDATHON 2026
          </textPath>
        </text>
        <circle cx="31.5" cy="100" r="2.6" />
        <circle cx="168.5" cy="100" r="2.6" />
        <rect width="200" height="250" mask={`url(#${id}-disc)`} />
      </g>
    </svg>
  );
}

/* The Studio1 wax seal, as on studio1hq.com (components/paper RubberStamp): poured orange wax with an
   irregular edge, pressed rings, lettering round the ring, the Studio1 mark pressed into the centre and a
   glossy highlight. Here it carries the certification words and sits straight. */
const WAX_EDGE = Array.from({ length: 36 }, (_, i) => {
  const angle = (i / 36) * Math.PI * 2;
  const r = 46 + Math.sin(i * 2.3) * 1.8 + Math.cos(i * 5.1) * 1.4;
  return `${(50 + r * Math.cos(angle)).toFixed(2)} ${(50 + r * Math.sin(angle)).toFixed(2)}`;
}).join(" L ");
const SEAL_LOGO =
  "M0 35C0 16.6807 14.0744 1.64844 32 0.126953V141H51.0523C52.4308 137.344 54.7446 133.689 57.9938 130.033C61.1446 126.508 64.6892 123.44 68.6277 120.829C72.5662 118.349 76.3569 116.782 80 116.129V86.7544C75.4708 87.9292 71.3846 89.6919 67.7415 92.0415C64 94.5225 60.7508 97.46 57.9938 100.854C56.5345 102.72 55.2545 104.659 54.1539 106.671V0H125C144.33 0 160 15.6699 160 35V125C160 144.33 144.33 160 125 160H124V18H104.948C103.569 21.6816 101.255 25.3628 98.0062 29.0444C94.8554 32.5942 91.3108 35.6841 87.3723 38.314C83.4338 40.812 79.6431 42.3896 76 43.0474V72.6304C80.5292 71.4473 84.6154 69.6724 88.2585 67.3057C92 64.8076 95.2492 61.8491 98.0062 58.4307C99.4655 56.5513 100.745 54.5986 101.846 52.5723V160H35C15.67 160 0 144.33 0 125V35Z";
const WAX = "#f97316";

/** Wax colours: Studio1 orange for participants and the Top 25, gold / silver / bronze for the winners. */
type WaxTone = "orange" | "gold" | "silver" | "bronze";
const WAX_TONES: Record<WaxTone, { body: [string, string, string]; press: [string, string]; ink: string; lip: string; spec: string; shade: string; light: string }> = {
  orange: { body: ["#ffa04c", "#fa8420", "#e2680e"], press: ["#f9841f", "#ec7314"], ink: "#5e1c06", lip: "#ffc394", spec: "#ffe6d2", shade: "#5a1a04", light: "#ffd0a8" },
  gold: { body: ["#f8dc86", "#e6b848", "#bf8a24"], press: ["#ecc257", "#d9a73a"], ink: "#553505", lip: "#fff1c4", spec: "#fff7dd", shade: "#5a3a04", light: "#fff0c0" },
  silver: { body: ["#f4f5f7", "#cdd0d6", "#9ea3ac"], press: ["#d8dbe0", "#c1c5cc"], ink: "#2c3139", lip: "#ffffff", spec: "#ffffff", shade: "#272b32", light: "#ffffff" },
  bronze: { body: ["#eaab78", "#c67d47", "#93532a"], press: ["#cd8853", "#b5703e"], ink: "#41200a", lip: "#f8cda6", spec: "#ffe3ca", shade: "#3e1a05", light: "#f5c49c" },
};

function WaxSeal({ id, text = "STUDIO1 CERTIFIED · BUILDATHON 2026 · ", tone = "orange" }: { id: string; text?: string; tone?: WaxTone }) {
  const t = WAX_TONES[tone];
  const fs = Math.min(6.1, (6.1 * 38) / text.length).toFixed(2);
  return (
    <svg className="bc-wax" viewBox="0 0 100 100" role="img" aria-label={text.replace(/ · $/, "").replace(/ · /g, ", ")}>
      <defs>
        <path id={`${id}-ring`} d="M50 50 m-29 0 a29 29 0 1 1 58 0 a29 29 0 1 1 -58 0" />
        {/* thick in the middle, thinner and deeper towards the poured edge */}
        <radialGradient id={`${id}-body`} cx="0.44" cy="0.4" r="0.62">
          <stop offset="0" stopColor={t.body[0]} />
          <stop offset="0.62" stopColor={t.body[1]} />
          <stop offset="1" stopColor={t.body[2]} />
        </radialGradient>
        <radialGradient id={`${id}-pressfill`} cx="0.46" cy="0.42" r="0.6">
          <stop offset="0" stopColor={t.press[0]} />
          <stop offset="1" stopColor={t.press[1]} />
        </radialGradient>
        <radialGradient id={`${id}-sheen`}>
          <stop offset="0" stopColor="#fff" stopOpacity="0.32" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        {/* wax lit as a raised surface: diffuse shading for the rounded body, a specular sheen on the lit edge */}
        <filter id={`${id}-wax`} x="-12%" y="-12%" width="124%" height="124%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation="3" result="height" />
          <feDiffuseLighting in="height" surfaceScale="4" diffuseConstant="1" lightingColor="#ffffff" result="diff">
            <feDistantLight azimuth="235" elevation="52" />
          </feDiffuseLighting>
          <feComponentTransfer in="diff" result="diffUp">
            <feFuncR type="linear" slope="0.95" intercept="0.32" />
            <feFuncG type="linear" slope="0.95" intercept="0.32" />
            <feFuncB type="linear" slope="0.95" intercept="0.32" />
          </feComponentTransfer>
          <feBlend in="SourceGraphic" in2="diffUp" mode="multiply" result="shaded" />
          <feSpecularLighting in="height" surfaceScale="4" specularConstant="0.7" specularExponent="26" lightingColor={t.spec} result="spec">
            <feDistantLight azimuth="235" elevation="58" />
          </feSpecularLighting>
          <feComposite in="spec" in2="SourceAlpha" operator="in" result="specIn" />
          <feComposite in="shaded" in2="specIn" operator="arithmetic" k1="0" k2="1" k3="0.55" k4="0" result="lit" />
          <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="5" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.1  0 0 0 0 0  0 0 0 0.08 -0.01" />
          <feComposite in2="SourceAlpha" operator="in" result="grain" />
          <feComposite in="lit" in2="SourceAlpha" operator="in" result="litIn" />
          <feMerge>
            <feMergeNode in="litIn" />
            <feMergeNode in="grain" />
          </feMerge>
        </filter>
        {/* the pressed centre: shadow along the inner top wall, light along the inner bottom */}
        <filter id={`${id}-press`} x="-10%" y="-10%" width="120%" height="120%">
          <feComponentTransfer in="SourceAlpha" result="inv">
            <feFuncA type="table" tableValues="1 0" />
          </feComponentTransfer>
          <feGaussianBlur in="inv" stdDeviation="1.5" result="invBlur" />
          <feOffset in="invBlur" dx="0.8" dy="1.6" result="dn" />
          <feFlood floodColor={t.shade} floodOpacity="0.7" />
          <feComposite in2="dn" operator="in" />
          <feComposite in2="SourceAlpha" operator="in" result="topShade" />
          <feOffset in="invBlur" dx="-0.6" dy="-1.2" result="up" />
          <feFlood floodColor={t.light} floodOpacity="0.55" />
          <feComposite in2="up" operator="in" />
          <feComposite in2="SourceAlpha" operator="in" result="lowLight" />
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="topShade" />
            <feMergeNode in="lowLight" />
          </feMerge>
        </filter>
        <filter id={`${id}-soft`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.6" />
        </filter>
      </defs>
      <path d={`M ${WAX_EDGE} Z`} fill={`url(#${id}-body)`} filter={`url(#${id}-wax)`} />
      <circle cx="50" cy="50" r="37" fill={`url(#${id}-pressfill)`} filter={`url(#${id}-press)`} />
      {/* pressed rings: dark groove with a light lip below */}
      <circle cx="50" cy="50" r="37" fill="none" stroke={t.ink} strokeOpacity="0.35" strokeWidth="0.8" />
      <circle cx="50" cy="50" r="21" fill="none" stroke={t.ink} strokeOpacity="0.45" strokeWidth="1.1" />
      <circle cx="50" cy="50.7" r="21" fill="none" stroke={t.lip} strokeOpacity="0.45" strokeWidth="0.6" />
      {/* lettering and mark pressed in: light lip under each, dark ink on top */}
      <text className="bc-wax-word" fill={t.lip} fillOpacity="0.45" fontSize={fs} fontWeight="700" letterSpacing="0.3" transform="translate(0 0.45)">
        <textPath href={`#${id}-ring`} textLength="178" lengthAdjust="spacing">
          {text}
        </textPath>
      </text>
      <text className="bc-wax-word" fill={t.ink} fillOpacity="0.82" fontSize={fs} fontWeight="700" letterSpacing="0.3">
        <textPath href={`#${id}-ring`} textLength="178" lengthAdjust="spacing">
          {text}
        </textPath>
      </text>
      <g transform="translate(39.5 40.3) scale(0.13125)">
        <path d={SEAL_LOGO} fillRule="evenodd" fill={t.lip} fillOpacity="0.4" />
      </g>
      <g transform="translate(39.5 39.5) scale(0.13125)">
        <path d={SEAL_LOGO} fillRule="evenodd" fill={t.ink} fillOpacity="0.7" />
      </g>
      {/* soft sheen where the light catches the wax */}
      <ellipse cx="33" cy="26" rx="13" ry="6" fill={`url(#${id}-sheen)`} transform="rotate(-32 33 26)" filter={`url(#${id}-soft)`} />
    </svg>
  );
}

/** The verification QR, straight on the paper like the certificate site. */
/** QR modules for a URL, as one SVG path in module units. */
function qrPath(value: string) {
  const q = qrcode(0, "M");
  q.addData(value);
  q.make();
  const size = q.getModuleCount();
  let path = "";
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (q.isDark(y, x)) path += `M${x} ${y}h1v1h-1z`;
  return { size, path };
}

function Qr({ ink = "#111111", value }: { ink?: string; value?: string }) {
  const qr = value ? qrPath(value) : CERT_QR;
  return (
    <svg className="bc-qr" viewBox={`0 0 ${qr.size} ${qr.size}`} shapeRendering="crispEdges" role="img" aria-label="Verification QR code">
      <path d={qr.path} fill={ink} />
    </svg>
  );
}

/** The sheet: wordmark and edition on top, title, then the credential lines and the
    emblem and QR, all on one set of margins. The date line and the QR share the bottom edge. */
function Sheet({ cert, emblem, qrInk, pill }: { cert: CertData; emblem: "orange" | "white"; qrInk: string; pill?: boolean }) {
  return (
    <div className="bc-sheet">
      <div className="bc-top">
        {pill ? (
          <span className="bc-pill">
            <Wordmark size="small" />
          </span>
        ) : (
          <div className="bc-mark">
            <Wordmark size="small" />
          </div>
        )}
        <span className="bc-edition">
          <b>2026</b>
          <em>EDITION</em>
        </span>
      </div>

      <div className="bc-block">
        <h2 className="bc-title">Certificate</h2>
        <p className="bc-sub">Of Participation</p>
      </div>

      <div className="bc-bottom">
        <div className="bc-details">
          <p className="bc-body">This certificate is proudly presented to</p>
          <p className="bc-name">{cert.name}</p>
          <p className="bc-body bc-after-name">For successfully participating in:</p>
          <p className="bc-event">Buildathon 2026</p>
          <p className="bc-body bc-desc">Organised by Studio1, 12–26 December 2026.</p>
          <p className="bc-body bc-desc">
            Your active participation and enthusiasm
            <br />
            contributed to the success of this event.
          </p>
          <p className="bc-body bc-date">
            Date of issue: <strong>{cert.issued}</strong>
          </p>
        </div>
        <aside className="bc-verify">
          <WaxSeal id={`wax-${emblem}`} />
          <Qr ink={qrInk} />
        </aside>
      </div>
    </div>
  );
}

/* Glass bricks from the /badge card: translucent toy bricks with a stud, thickest at the
   outer edge and fading towards the text. Same grid, colours and fall-off as the badge. */
const BRICK_KEYS = "ROYGBPVb";
const GRID = 50;
const STRIP = 330;
function rgb(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function GlassBricks() {
  const out = [];
  for (let gy = 0; gy * GRID < 1240; gy++) {
    for (let gx = 0; (gx + 1) * GRID <= STRIP; gx++) {
      const x = gx * GRID;
      const y = gy * GRID;
      const d = Math.min(1, Math.max(0, 1 - (x + GRID) / STRIP) * 1.25);
      const n = Math.sin((gx + 1) * 12.9898 + (gy + 1) * 78.233) * 43758.5453;
      const r = n - Math.floor(n);
      if (r > 0.18 + d * 0.62) continue;
      const [cr, cg, cb] = rgb(PALETTE[BRICK_KEYS[Math.floor(r * 997) % BRICK_KEYS.length]] ?? "#2f8cff");
      const s = GRID - 9;
      const bx = x + 4.5;
      const by = y + 4.5;
      const a = 0.13 + d * 0.18;
      const c = `${cr}, ${cg}, ${cb}`;
      const gid = `gb-${gx}-${gy}`;
      out.push(
        <g key={gid}>
          <defs>
            <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={`rgba(${c}, ${a + 0.1})`} />
              <stop offset="1" stopColor={`rgba(${c}, ${a * 0.55})`} />
            </linearGradient>
          </defs>
          <rect x={bx} y={by} width={s} height={s} rx="8" fill={`url(#${gid})`} stroke={`rgba(${c}, ${a + 0.18})`} strokeWidth="1.6" />
          <rect x={bx + 4.5} y={by + 3.5} width={s - 9} height="5.5" rx="2.75" fill="rgba(255,255,255,0.55)" />
          <circle cx={bx + s / 2} cy={by + s / 2 + 1} r={s * 0.2} fill="rgba(255,255,255,0.4)" stroke={`rgba(${c}, ${a + 0.12})`} strokeWidth="1.3" />
        </g>,
      );
    }
  }
  return (
    <svg className="bc-bricks" viewBox={`0 0 ${STRIP} 1240`} aria-hidden>
      {out}
    </svg>
  );
}

/** Variation 1: the "I'm participating" badge look. White paper, glass bricks down the left. */
export function CertParticipantBadge({ cert = SAMPLE }: { cert?: CertData }) {
  return (
    <div className={`bc bc-bd ${geist.variable} ${script.variable}`}>
      <GlassBricks />
      <Sheet cert={cert} emblem="orange" qrInk="#111111" />
    </div>
  );
}

/** Variation 2: split sheet. A burnt-orange panel (grain, contour lines, the wordmark and a dotted
    Victoria Memorial) beside warm ivory paper carrying the certificate in ink, the seal and the QR. */
export type CertKind = "participant" | "top25" | "winner-1" | "winner-2" | "winner-3";
const KIND: Record<CertKind, { sub: string; lead: string; desc: [string, string]; seal: string; tone: WaxTone }> = {
  participant: {
    sub: "Of Participation",
    lead: "For successfully participating in:",
    desc: ["Your active participation and enthusiasm", "contributed to the success of this event."],
    seal: "STUDIO1 CERTIFIED · BUILDATHON 2026 · ",
    tone: "orange",
  },
  top25: {
    sub: "Of Achievement",
    lead: "For finishing in the Top 25 at:",
    desc: ["Your project stood out among all submissions", "and earned you a place in the Top 25."],
    seal: "STUDIO1 CERTIFIED · TOP 25 · BUILDATHON 2026 · ",
    tone: "orange",
  },
  "winner-1": {
    sub: "Of Excellence",
    lead: "For winning 1st place at:",
    desc: ["Your exceptional project was judged the best", "of all submissions at this event."],
    seal: "STUDIO1 CERTIFIED · 1ST PLACE · BUILDATHON 2026 · ",
    tone: "orange",
  },
  "winner-2": {
    sub: "Of Excellence",
    lead: "For winning 2nd place at:",
    desc: ["Your exceptional project was judged among", "the very best submissions at this event."],
    seal: "STUDIO1 CERTIFIED · 2ND PLACE · BUILDATHON 2026 · ",
    tone: "orange",
  },
  "winner-3": {
    sub: "Of Excellence",
    lead: "For winning 3rd place at:",
    desc: ["Your exceptional project was judged among", "the very best submissions at this event."],
    seal: "STUDIO1 CERTIFIED · 3RD PLACE · BUILDATHON 2026 · ",
    tone: "orange",
  },
};

export function CertParticipantContour({ cert = SAMPLE, sharp = false, kind = "participant" }: { cert?: CertData; sharp?: boolean; kind?: CertKind }) {
  const k = KIND[kind];
  return (
    <div className={`bc bc-sp${sharp ? " sp-sharp" : ""} ${geist.variable} ${script.variable}`}>
      <div className="sp-panel">
        <img src="/social/topo-large.svg" alt="" className="sp-contour" />
        <i className="sp-grain" aria-hidden />
        <img src="/social/results/memorial-dots-cream.png" alt="Victoria Memorial, Kolkata" className="sp-memorial" />
        <div className="sp-mark">
          <Wordmark size="small" />
        </div>
      </div>

      <div className="sp-paper">
        <i className="sp-paper-grain" aria-hidden />
        <div className="sp-top">
          <span className="bc-edition sp-edition">
            <b>2026</b>
            <em aria-label="Edition">{"EDITION".split("").map((ch, i) => <span key={i} aria-hidden>{ch}</span>)}</em>
          </span>
        </div>

        <div className="sp-block">
          <h2 className="sp-title">Certificate</h2>
          <p className="sp-sub">
            {k.sub}
            {kind.startsWith("winner") && <i aria-hidden>✦</i>}
          </p>
        </div>

        <div className="sp-recipient">
          <p className="sp-body">This certificate is proudly presented to</p>
          <p className="sp-name">{cert.name}</p>
        </div>

        <div className="sp-bottom">
          <div className="sp-details">
            <p className="sp-body">{k.lead}</p>
            <p className="sp-event">Buildathon 2026</p>
            <p className="sp-body sp-desc">Organised by Studio1, 12–26 December 2026.</p>
            <p className="sp-body sp-desc">
              {k.desc[0]}
              <br />
              {k.desc[1]}
            </p>
            <p className="sp-body sp-date">
              Date of issue: <strong>{cert.issued}</strong>
            </p>
          </div>
          <aside className="sp-verify">
            <WaxSeal id={`sp-wax-${kind}`} text={k.seal} tone={k.tone} />
            <Qr ink="#1a120c" value={cert.url} />
          </aside>
        </div>
      </div>
    </div>
  );
}

/* Variation 3: rounded cream card in a burnt-orange frame; a mosaic of geometric tiles in Studio1
   oranges fills the left, the certificate sits in a column on the right. */
const TONES = ["#f26a1b", "#f8a066", "#c2410c", "#fcc9a0", "#9a3412"];
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function Mosaic() {
  const S = 100;
  const COLS = 7;
  const ROWS = 12;
  const r = rng(2026);
  const cells = [];
  for (let gy = 0; gy < ROWS; gy++) {
    for (let gx = 0; gx < COLS; gx++) {
      const x = gx * S;
      const y = gy * S;
      const edge = gx === COLS - 1 ? 0.6 : gx === COLS - 2 ? 0.2 : 0.04;
      const roll = r();
      const bgI = Math.floor(r() * TONES.length);
      let fgI = Math.floor(r() * TONES.length);
      if (fgI === bgI) fgI = (fgI + 2) % TONES.length;
      const bg = TONES[bgI];
      const fg = TONES[fgI];
      const k = Math.floor(r() * 4);
      const kind = Math.floor(r() * 8);
      const cx = x + S / 2;
      const cy = y + S / 2;
      const rot = `rotate(${k * 90} ${cx} ${cy})`;
      const key = `${gx}-${gy}`;
      if (roll < edge) {
        // the ragged edge: a few loose leaves and dots on the card
        if (r() < 0.5) {
          cells.push(
            <path key={key} d={`M${x + 18} ${y + 82}Q${x + 18} ${y + 18} ${x + 82} ${y + 18}Q${x + 82} ${y + 82} ${x + 18} ${y + 82}Z`} fill={fg} transform={rot} />,
          );
        } else if (r() < 0.5) {
          cells.push(<circle key={key} cx={cx} cy={cy} r={12} fill={fg} />);
        }
        continue;
      }
      const g = [<rect key="b" x={x} y={y} width={S} height={S} fill={bg} />];
      switch (kind) {
        case 0: // quarter circle
          g.push(<path key="f" d={`M${x} ${y}H${x + S}A${S} ${S} 0 0 1 ${x} ${y + S}Z`} fill={fg} transform={rot} />);
          break;
        case 1: // half circle
          g.push(<path key="f" d={`M${x} ${y + S}A${S / 2} ${S / 2} 0 0 1 ${x + S} ${y + S}Z`} fill={fg} transform={rot} />);
          break;
        case 2: // circle
          g.push(<circle key="f" cx={cx} cy={cy} r={S / 2 - 8} fill={fg} />);
          break;
        case 3: // arch
          g.push(<path key="f" d={`M${x + 14} ${y + S}V${y + 50}A36 36 0 0 1 ${x + 86} ${y + 50}V${y + S}Z`} fill={fg} transform={rot} />);
          break;
        case 4: // leaf
          g.push(<path key="f" d={`M${x} ${y + S}Q${x} ${y} ${x + S} ${y}Q${x + S} ${y + S} ${x} ${y + S}Z`} fill={fg} transform={rot} />);
          break;
        case 5: // ring
          g.push(<circle key="f" cx={cx} cy={cy} r={S / 2 - 20} fill="none" stroke={fg} strokeWidth={16} />);
          break;
        case 6: // diagonal half
          g.push(<path key="f" d={`M${x} ${y}H${x + S}L${x} ${y + S}Z`} fill={fg} transform={rot} />);
          break;
        default: // two dots
          g.push(<circle key="f" cx={x + 30} cy={y + 30} r={14} fill={fg} transform={rot} />);
          g.push(<circle key="g" cx={x + 70} cy={y + 70} r={14} fill={fg} transform={rot} />);
      }
      cells.push(<g key={key}>{g}</g>);
    }
  }
  return (
    <svg className="mz-art" viewBox="0 0 700 1200" preserveAspectRatio="xMinYMid slice" aria-hidden>
      {cells}
    </svg>
  );
}

export function CertParticipantMosaic({ cert = SAMPLE }: { cert?: CertData }) {
  return (
    <div className={`bc bc-mz ${geist.variable} ${script.variable}`}>
      <div className="mz-card">
        <Mosaic />
        <div className="mz-col">
          <div className="mz-top">
            <div className="mz-mark">
              <Wordmark size="small" />
            </div>
            <span className="bc-edition mz-edition">
              <b>2026</b>
              <em>EDITION</em>
            </span>
          </div>

          <div className="mz-block">
            <h2 className="mz-title">Certificate</h2>
            <p className="mz-sub">
              Of Participation <i aria-hidden>✦</i>
            </p>
          </div>

          <p className="mz-body mz-lead">This certificate is proudly presented to</p>
          <p className="mz-name">{cert.name}</p>

          <p className="mz-body mz-for">For successfully participating in</p>
          <p className="mz-event">Buildathon 2026</p>
          <p className="mz-body mz-desc">
            Organised by Studio1, 12–26 December 2026. Your active participation
            <br />
            and enthusiasm contributed to the success of this event.
          </p>

          <div className="mz-foot">
            <div className="mz-date">
              <span>Date of issue</span>
              <b>{cert.issued}</b>
            </div>
            <div className="mz-marks">
              <WaxSeal id="mz-wax" />
              <Qr ink="#2b140a" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Variation 4: a deep-orange band down the left with "Certificate" set up it, bow-tie triangle
   pattern in two corners, everything else centred on white. */
function BowTies({ className, cols, rows }: { className: string; cols: number; rows: number }) {
  const S = 40;
  const out = [];
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < cols; x++) {
      const X = x * S;
      const Y = y * S;
      out.push(
        <path key={`${x}-${y}`} d={`M${X} ${Y}H${X + S}L${X + S / 2} ${Y + S / 2}ZM${X} ${Y + S}H${X + S}L${X + S / 2} ${Y + S / 2}Z`} fill="#fff4ea" />,
      );
    }
  return (
    <svg className={className} viewBox={`0 0 ${cols * S} ${rows * S}`} aria-hidden>
      <rect width={cols * S} height={rows * S} fill="#f26a1b" />
      {out}
    </svg>
  );
}

export function CertParticipantBand({ cert = SAMPLE }: { cert?: CertData }) {
  return (
    <div className={`bc bc-bn ${geist.variable} ${script.variable}`}>
      <div className="bn-band">
        <span className="bn-vert">Certificate</span>
        <BowTies className="bn-tri-band" cols={7} rows={2} />
      </div>
      <BowTies className="bn-tri-corner" cols={6} rows={2} />

      <div className="bn-main">
        <div className="bn-mark">
          <Wordmark size="small" />
        </div>
        <div className="bn-center">
          <h2 className="bn-title">Certificate</h2>
          <p className="bn-sub">Of Participation</p>
          <p className="bn-body bn-lead">This certificate is proudly presented to</p>
          <p className="bn-name">{cert.name}</p>
          <p className="bn-body bn-desc">
            For successfully participating in <b>Buildathon 2026</b>, organised by Studio1, 12–26 December 2026.
            <br />
            Your active participation and enthusiasm contributed to the success of this event.
          </p>
        </div>
        <div className="bn-foot">
          <div className="bn-cell">
            <b>{cert.issued}</b>
            <span>Date of issue</span>
          </div>
          <WaxSeal id="bn-wax" />
          <div className="bn-cell bn-cell-qr">
            <Qr ink="#2b140a" />
            <span>Scan to verify</span>
          </div>
        </div>
      </div>
    </div>
  );
}


/** Contour variant with the memorial filling the panel width, hard-edged (no bottom fade). */
export function CertParticipantContourSharp({ cert = SAMPLE }: { cert?: CertData }) {
  return <CertParticipantContour cert={cert} sharp />;
}

/** Top 25 and winner certificates: the final contour design with their own subline, wording and seal. */
export function CertTop25({ cert = SAMPLE }: { cert?: CertData }) {
  return <CertParticipantContour cert={cert} sharp kind="top25" />;
}
export function CertWinner({ cert = SAMPLE, place }: { cert?: CertData; place: 1 | 2 | 3 }) {
  return <CertParticipantContour cert={cert} sharp kind={`winner-${place}`} />;
}
