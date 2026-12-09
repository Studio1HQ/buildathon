type P = { size?: number; className?: string };

const paths: Record<string, React.ReactNode> = {
  award: (
    <>
      <circle cx="12" cy="9" r="6" />
      <path d="m12 15 3.4 5.9 1.6-3.2 3.5.2-3.4-5.9M6.8 12.1 3.4 18l3.5-.2 1.6 3.2L12 15" />
    </>
  ),
  calendar: (
    <>
      <rect x="4" y="5" width="16" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M4 11h16M8 15h2v2H8z" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3.6 9h16.8M3.6 15h16.8M11.5 3a17 17 0 0 0 0 18M12.5 3a17 17 0 0 1 0 18" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="7" r="4" />
      <path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2M16 3.1a4 4 0 0 1 0 7.8M21 21v-2a4 4 0 0 0-3-3.9" />
    </>
  ),
  code: <path d="m7 8-4 4 4 4M17 8l4 4-4 4M14 4l-4 16" />,
  chip: (
    <>
      <rect x="5" y="5" width="14" height="14" rx="1" />
      <path d="M9 9h6v6H9zM3 10h2M3 14h2M10 3v2M14 3v2M21 10h-2M21 14h-2M14 21v-2M10 21v-2" />
    </>
  ),
  brush: (
    <>
      <path d="M3 21v-4a4 4 0 1 1 4 4H3" />
      <path d="M21 3A16 16 0 0 0 8.2 13.2M21 3a16 16 0 0 1-10.2 12.8M10.6 9a9 9 0 0 1 4.4 4.4" />
    </>
  ),
  layers: (
    <>
      <path d="m12 4-8 4 8 4 8-4-8-4" />
      <path d="m4 12 8 4 8-4M4 16l8 4 8-4" />
    </>
  ),
  bulb: (
    <>
      <path d="M3 12h1m8-9v1m8 8h1M5.6 5.6l.7.7m12.1-.7-.7.7" />
      <path d="M9 16a5 5 0 1 1 6 0 3.5 3.5 0 0 0-1 3 2 2 0 0 1-4 0 3.5 3.5 0 0 0-1-3M9.7 17h4.6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  gavel: (
    <path d="m13 10 7.4 7.4a1.5 1.5 0 0 1-2 2L11 12M6 9l4 4M13 10l-4-4M3 21h7M6.8 15.2l-2.4-2.4a1 1 0 0 1 0-1.4l6.8-6.8a1 1 0 0 1 1.4 0l2.4 2.4a1 1 0 0 1 0 1.4l-6.8 6.8a1 1 0 0 1-1.4 0z" />
  ),
  arrowUpRight: <path d="M17 7 7 17M8 7h9v9" />,
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  chevronDown: <path d="m6 9 6 6 6-6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M3 12h1m8-9v1m8 8h1m-9 8v1M5.6 5.6l.7.7m12.1-.7-.7.7m0 11.4.7.7m-12.1-.7-.7.7" />
    </>
  ),
  moon: <path d="M12 3h.4a7.5 7.5 0 0 0 8.6 11.1A9 9 0 1 1 12 3z" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  check: <path d="m5 12 5 5L20 7" />,
};

export function Icon({ name, size = 24, className }: P & { name: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {paths[name]}
    </svg>
  );
}

/** Pixel block cluster in orange shades (nested squares, like stacked pixels). */
const clusters: Record<string, [number, number, number][]> = {
  tl: [[0, 0, 0], [1, 0, 1], [2, 0, 0], [0, 1, 2], [1, 1, 3], [0, 2, 0], [3, 0, 3], [0, 3, 1], [4, 0, 2]],
  tr: [[4, 0, 1], [3, 0, 0], [4, 1, 2], [2, 0, 3], [4, 2, 0], [3, 1, 1], [1, 0, 2], [4, 3, 3], [2, 1, 0]],
  bl: [[0, 3, 1], [1, 3, 0], [0, 2, 2], [2, 3, 3], [0, 1, 0], [1, 2, 3], [3, 3, 2]],
  br: [[4, 3, 0], [3, 3, 2], [4, 2, 1], [2, 3, 3], [4, 1, 0], [3, 2, 1], [1, 3, 2], [3, 1, 3]],
};
const shades = [
  ["#f97316", "#ea580c", "#c2410c"],
  ["#fdba74", "#fb923c", "#f97316"],
  ["#c2410c", "#9a3412", "#7c2d12"],
  ["#fed7aa", "#fdba74", "#fb923c"],
];

export function PixelCluster({ corner, className }: { corner: "tl" | "tr" | "bl" | "br"; className?: string }) {
  const T = 36;
  return (
    <svg viewBox={`0 0 ${T * 5} ${T * 4}`} className={className} aria-hidden>
      {clusters[corner].map(([c, r, k], i) => (
        <g key={i} transform={`translate(${c * T} ${r * T})`}>
          <rect width={T} height={T} fill={shades[k][0]} />
          <rect x={T / 4} y={T / 4} width={T / 2} height={T / 2} fill={shades[k][1]} />
          <rect x={T / 4} y={T / 4} width={T / 4} height={T / 4} fill={shades[k][2]} />
        </g>
      ))}
    </svg>
  );
}
