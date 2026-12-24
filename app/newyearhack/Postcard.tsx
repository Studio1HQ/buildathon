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

/** Button label ending in the Luma wordmark. Words and logo are one drawing (100 units = 1em) on the same baseline, y 95:
 *  as separate elements the browser rounds each to its own pixel and the logo drifts off the line. `w` is the words' width. */
export function LumaLabel({ words, w }: { words: string; w: number }) {
  return (
    <svg className="npc-luma" viewBox={`0 0 ${w + 288} 120`} style={{ width: `${(w + 288) / 100}em` }} aria-hidden>
      <text x={w} y="95" textAnchor="end" fontSize="100" letterSpacing="-1" fill="currentColor">{words}</text>
      <path
        transform={`translate(${w + 30} 2.19) scale(0.35606)`}
        fill="currentColor"
        d="M38.53 260.65H.43V27.86h38.1zm86.46 2.77c-42.25 0-66.48-22.96-66.48-63V89.33h38.1v108.28c0 23.61 8.7 32.39 32.12 32.39 30.35 0 42.73-14.54 42.73-50.17v-90.5h38.1v171.33h-36.54v-29.91c-4.99 22.98-27.12 32.67-48.03 32.67m347.2-2.77H434.4V149.87c0-22.5-7.01-30.87-25.88-30.87-24.28 0-37.11 14.45-37.11 41.79v99.86h-37.79V149.87c0-21.93-7.23-30.87-24.94-30.87-31.59 0-38.05 32.96-38.05 41.79v99.86h-38.1V89.33h36.54v29.96c6.49-21.02 27.02-33.71 47.72-33.71 20.69 0 38.09 7.9 45.64 33.71 10.13-26.76 28.35-33.71 50.15-33.71 37.88 0 59.61 18.88 59.61 51.81zm76.65 2.77c-52.62 0-61.55-33.45-61.55-50.52 0-20.1 8.83-38.21 27.93-45.55 8.41-3.11 16.52-5.43 24.84-7.1 7.33-1.47 18.64-3.03 26.91-4.17l2.73-.38c14.38-2 29.67-9.21 29.67-18.62 0-16-20.51-18.39-32.74-18.39-13.87 0-23.64 3.57-27.53 10.05-3.49 6.46-3.73 7.97-4.62 13.6l-.62 4.43h-38.1l.68-5.61c1.35-11.14 3.41-19.03 6.48-24.83 10.54-20.39 31.77-30.75 63.08-30.75 26.11 0 44.63 8.23 53.26 15.94 5.31 4.6 9.1 9.84 11.89 16.46 5.84 12.36 6.32 20.63 6.32 29.4v86.43c0 8.07.78 14.97 2.31 20.5l1.76 6.35h-38.91l-.7-4.19c-.5-2.96-.67-19.75-.88-26.23-8.99 23.61-28.27 33.18-52.21 33.18m50.53-93.72c-7.97 6.11-20.47 9.6-38.62 13.23-31.27 5.78-36.54 13.06-36.54 27.22 0 12.5 10.63 20.26 27.75 20.26 33.23 0 47.41-15.48 47.41-51.77zm124.2-105.51C688.46 64.19 660 35.73 660 .62c0 35.11-28.46 63.57-63.57 63.57 35.11 0 63.57 28.46 63.57 63.57 0-35.11 28.46-63.57 63.57-63.57"
      />
    </svg>
  );
}

/** New Year's Hack invitation postcard, 1800 x 1138: the pixel laptop in the sky and the invitation on the left, stamp and details on
 *  the right. With `register` it is the website's card, made out to `to`, with a Luma button; with `visit`, the picture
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

      <div className="npc-art"><img src="/newyearhack/art.webp" alt="A pixel laptop in a bright sky with little icons flying out of it" width={1672} height={941} /></div>
      <img className="npc-stamp" src="/newyearhack/stamp.webp" alt="" width={1000} height={1112} />
      <RubberStamp />

      <div className="npc-ink">
        <h1 className="npc-title">
          Ne<Px>w</Px> <Px>Y</Px>ear&rsquo;s Ha<Px>c</Px>k 2027
        </h1>
        <p className="npc-msg">
          Studio1 invites you to start the year building. Bring an idea, find a team, and turn it into something that works.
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
        <a className="npc-btn" href={register} target="_blank" rel="noopener noreferrer" aria-label="Register on Luma">
          <LumaLabel words="Register on" w={503} />
        </a>
      )}
    </article>
  );
}
