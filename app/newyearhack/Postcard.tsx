/* eslint-disable @next/next/no-img-element */
import { Px } from "@/components/Logo";
import "./postcard.css";

const MARK =
  "M0 35C0 16.6807 14.0744 1.64844 32 0.126953V141H51.0523C52.4308 137.344 54.7446 133.689 57.9938 130.033C61.1446 126.508 64.6892 123.44 68.6277 120.829C72.5662 118.349 76.3569 116.782 80 116.129V86.7544C75.4708 87.9292 71.3846 89.6919 67.7415 92.0415C64 94.5225 60.7508 97.46 57.9938 100.854C56.5345 102.72 55.2545 104.659 54.1539 106.671V0H125C144.33 0 160 15.6699 160 35V125C160 144.33 144.33 160 125 160H124V18H104.948C103.569 21.6816 101.255 25.3628 98.0062 29.0444C94.8554 32.5942 91.3108 35.6841 87.3723 38.314C83.4338 40.812 79.6431 42.3896 76 43.0474V72.6304C80.5292 71.4473 84.6154 69.6724 88.2585 67.3057C92 64.8076 95.2492 61.8491 98.0062 58.4307C99.4655 56.5513 100.745 54.5986 101.846 52.5723V160H35C15.67 160 0 144.33 0 125V35Z";

/** Ring segments [radius, from, to, width] in degrees clockwise from the top; the gaps are where the rubber missed. */
const RING: [number, number, number, number][] = [
  [140, 2, 26, 4], [140, 31, 33, 3], [140, 37, 62, 5], [140, 62, 104, 8], [140, 104, 118, 5], [140, 121, 131, 4], [140, 134, 135.5, 4], [140, 138, 139, 4],
  [140, 143, 158, 4], [140, 163, 164, 4], [140, 171, 172, 4], [140, 178, 186, 3], [140, 189, 222, 8], [140, 222, 249, 6], [140, 251, 300, 6], [140, 300, 340, 5], [140, 347, 349, 3], [140, 352, 354, 3],
  [95, 304, 357, 6], [95, 1, 14, 4], [95, 19, 25, 4], [95, 76, 97, 4], [95, 101, 108, 4], [95, 112, 138, 4], [95, 166, 211, 6], [95, 217, 236, 4], [95, 258, 300, 4],
];
const arc = (r: number, a: number, b: number) => {
  const pt = (d: number) => `${(150 + r * Math.sin((d * Math.PI) / 180)).toFixed(2)} ${(150 - r * Math.cos((d * Math.PI) / 180)).toFixed(2)}`;
  return `M${pt(a)}A${r} ${r} 0 0 1 ${pt(b)}`;
};

/** Worn rubber stamp: "Hackathon by Studio1". */
function RubberStamp() {
  return (
    <svg className="npc-rs" viewBox="0 0 300 300" aria-label="Hackathon by Studio1">
      <defs>
        <path id="npc-rs-top" d="M44 150A106 106 0 0 1 256 150" />
        <path id="npc-rs-bot" d="M25 150A125 125 0 0 0 275 150" />
        {/* bleeding edges, then patches where the ink did not take */}
        <filter id="npc-rs-worn" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.11" numOctaves="3" seed="11" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3.4" xChannelSelector="R" yChannelSelector="G" result="d" />
          <feTurbulence type="fractalNoise" baseFrequency="0.22" numOctaves="3" seed="23" result="p" />
          <feColorMatrix in="p" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 8 0 0 -2" result="m" />
          <feComposite in="d" in2="m" operator="in" />
        </filter>
      </defs>
      <g filter="url(#npc-rs-worn)" fill="currentColor">
        <g fill="none" stroke="currentColor" strokeLinecap="round">
          {RING.map(([r, a, b, w]) => <path key={`${r}-${a}`} d={arc(r, a, b)} strokeWidth={w} />)}
        </g>
        <text className="npc-rs-t"><textPath href="#npc-rs-top" startOffset="50%" textAnchor="middle">HACKATHON</textPath></text>
        <text className="npc-rs-t"><textPath href="#npc-rs-bot" startOffset="50%" textAnchor="middle">STUDIO1</textPath></text>
        <text x="150" y="112" textAnchor="middle" className="npc-rs-by">by</text>
        <path d={MARK} transform="translate(112 132) scale(0.475)" fillRule="evenodd" />
      </g>
    </svg>
  );
}

/** New Year's Hack invitation postcard, 1800 x 1138: the pixel laptop in the sky and the invitation on the left, stamp and details on
 *  the right. With `register` it is the website's card, made out to `to`, with a Register button; with `visit`, the picture
 *  people share, which gives the website instead; without either, the print card
 *  with the guest's line left blank. */
export function NyhPostcard({ register, to, toSize = 72, visit }: { register?: string; to?: string; toSize?: number; visit?: string }) {
  const lines: [string, string?][] = [["To", to], ["From", "Studio1"]];
  return (
    <article className={register || visit ? "npc npc-web" : "npc"}>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
        {/* letterpress: slightly soft edges and thin spots in the ink */}
        <filter id="npc-ink" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.4" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1.3" result="d" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 2.4 0 0 0.02" result="m" />
          <feComposite in="d" in2="m" operator="in" />
        </filter>
      </svg>

      <div className="npc-art"><img src="/newyearhack/art-mountain.webp" alt="A white printed mountain under a deep blue sky" width={1472} height={1000} /></div>
      <img className="npc-stamp" src="/newyearhack/stamp.webp" alt="" width={1000} height={1112} />
      <RubberStamp />

      <div className="npc-ink">
        <h1 className="npc-title">
          Ne<Px>w</Px> <Px>Y</Px>ear&rsquo;s Ha<Px>c</Px>k 2027
        </h1>
        <p className="npc-msg">
          Studio1 invites you to start the year building. Bring an idea and turn it into something that works.
        </p>
        <p className="npc-label npc-cta">{register || visit ? "studio1hq.com" : "Dates and registration on Luma"}</p>

        <i className="npc-rule npc-rule-a" />
        <span className="npc-label npc-mid">New Year&rsquo;s Hack by Studio1</span>
        <i className="npc-rule npc-rule-b" />

        <p className="npc-head">In<Px>v</Px>itat<Px>i</Px>on</p>
        {lines.map(([f, v], i) => (
          <div key={f} className={`npc-field npc-field-${i + 1}`}><span className="npc-label">{f}</span>{v && <b style={i === 0 ? { fontSize: `calc(${toSize} * var(--fs, 1) * var(--u))` } : undefined}>{v}</b>}</div>
        ))}
        {!register && !visit && <p className="npc-label npc-cta npc-foot">studio1hq.com</p>}
      </div>

      {visit && <p className="npc-btn">Visit {visit}</p>}
      {register && (
        <a className="npc-btn" href={register} target="_blank" rel="noopener">Register now</a>
      )}
    </article>
  );
}
