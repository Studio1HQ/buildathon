// The silver and black objects of the New Year's Hack as distance functions in GLSL, drawn by hack2-cup.mjs. Each stands around x 0, y 1.22, z 0 and is about 2.4 tall.
// these are round, so they turn around their own length instead of being turned, and look the same again after a third or a half of a turn
export const ROUND = { kickoff: 3, firsttest: 3, demoday: 2 };
// what each object is made of: x is the distance to it, y is 1 for silver and 0 for black
export const SHAPES = {
  cup: `vec2 map(vec3 p) {
  vec2 q = vec2(length(p.xz), p.y);
  float body = max(bowl(q, .70, 1.27), q.y - 2.36);
  float d2 = star(p.xy - vec2(0., 1.82), .27, 3.35), rel = max(d2 * .8, body - .016 + d2 * .55);
  float stem = max((q.x - .125 - .235 * pow(clamp((1.0 - q.y) / .42, 0., 1.), 2.4) - .05 * smoothstep(1., 1.16, q.y)) * .72, max(.55 - q.y, q.y - 1.2));
  float m = smin(body, stem, .06);
  m = smin(m, length(q - vec2(.375, .605)) - .042, .03);
  m = smin(m, length(q - vec2(.185, 1.075)) - .033, .02);
  m = smin(m, length(q - vec2(.21, 1.14)) - .03, .02);
  vec2 a = vec2(abs(p.x), p.y);
  float c = min(min(bez(a, vec2(.60, 2.08), vec2(.80, 2.36), vec2(1.02, 2.28)), bez(a, vec2(1.02, 2.28), vec2(1.26, 2.193), vec2(1.16, 1.88))), bez(a, vec2(1.16, 1.88), vec2(1.057, 1.56), vec2(.52, 1.43)));
  m = smin(m, length(vec2(c, p.z)) - .09, .07);
  m = max(m, -max(bowl(q, .645, 1.2), q.y - 2.6));
  m = smin(m, length(q - vec2(.70, 2.36)) - .066, .03);
  if (p.z * p.z > .04) m = min(m, rel);
  float b = min(block(p - vec3(0., .15, 0.), vec3(.66, .15, .66), .045), block(p - vec3(0., .42, 0.), vec3(.49, .13, .49), .045));
  return m < b ? vec2(m, 1.) : vec2(b, 0.);
}
`,
  calendar: `vec2 map(vec3 p) {
  vec3 q = p - vec3(0., 1.08, 0.); float o = box(q.xy, vec2(1.04, .96), .22), m = slab(q.z, o, .20 + .08 * swell(q.xy), .08);
  vec3 g = vec3(abs(q.x) - .50, q.y - .93, q.z); m = min(m, length(vec2(length(g.yz) - .33, g.x)) - .075);
  float b = slab(q.z, max(o - .03, .40 - q.y), .27, .06);
  vec2 c = vec2(q.x - .58 * clamp(floor(q.x / .58 + .5), -1., 1.), abs(q.y + .30) - .27); b = min(b, slab(q.z, box(c, vec2(.18, .155), .05), .32, .03));
  return m < b ? vec2(m, 1.) : vec2(b, 0.);
}
`,
  pin: `vec2 map(vec3 p) {
  vec3 q = p - vec3(0., 1.62, 0.); vec2 k = vec2(abs(q.x), -q.y); float R = .84, e = .10, H = 1.30, s = (R - e) / H, a = sqrt(1. - s * s), t = dot(k, vec2(-s, a));
  float o = t < 0. ? length(k) - R : t > a * H ? length(k - vec2(0., H)) - e : dot(k, vec2(a, s)) - R;
  float m = slab(q.z, max(o, .33 - length(q.xy)), .30, .17);
  vec2 f = vec2(length(p.xz) - .62, abs(p.y - .11) - .11) + .05; float b = length(max(f, 0.)) + min(max(f.x, f.y), 0.) - .05;
  return m < b ? vec2(m, 1.) : vec2(b, 0.);
}
`,
  form: `vec2 map(vec3 p) {
  vec3 q = p - vec3(0., 1.16, 0.); float o = box(q.xy, vec2(.90, 1.14), .20), m = slab(q.z, o, .18 + .08 * swell(q.xy), .08);
  float b = min(slab(q.z, box(q.xy - vec2(0., 1.06), vec2(.44, .19), .08), .33, .07), slab(q.z, box(q.xy - vec2(0., 1.27), vec2(.20, .16), .12), .20, .07));
  vec2 k = vec2(q.z < 0. ? -q.x : q.x, q.y); b = min(b, slab(q.z, min(line(k, vec2(-.42, .20), vec2(-.12, -.10)), line(k, vec2(-.12, -.10), vec2(.44, .56))) - .10, .31, .04));
  b = min(b, slab(q.z, min(box(q.xy + vec2(0., .50), vec2(.52, .075), .06), box(q.xy + vec2(0., .80), vec2(.52, .075), .06)), .29, .03));
  return m < b ? vec2(m, 1.) : vec2(b, 0.);
}
`,
  star: `vec2 map(vec3 p) { vec3 q = p - vec3(0., 1.22, 0.); float d = star(q.xy, .86, 2.75) - .16; return vec2((d + 1.45 * sqrt(q.z * q.z + .012)) / 1.76, 1.); }
`,
  // the left branch: a thin stem along a circle with six pairs of leaves and one at its tip, each leaf with a ridge and rolled a little to one side, so that they all catch the light differently
  laurel: `float leaf(vec3 p, vec2 at, vec2 way, float roll, float big) {
  vec2 q = p.xy - at; q = vec2(q.x * way.y - q.y * way.x, dot(q, way)) / big; q.y -= .30; float z = p.z / big - q.x * roll + .35 * q.y * q.y; vec2 a = abs(q);
  float v = (a.y - .29) * .238 > a.x * .29 ? length(a - vec2(0., .29)) : length(a + vec2(.238, 0.)) - .375; return slab(z, v, .035 + .5 * max(-v, 0.), .03) * big * .8;
}
vec2 map(vec3 p) {
  vec2 c = vec2(.80, 1.20), d = p.xy - c; float a = atan(d.y, -d.x), m = length(vec2(length(d - 1.18 * vec2(-cos(clamp(a, -1.22, 1.02)), sin(clamp(a, -1.22, 1.02)))), p.z)) - .032;
  for (int i = 0; i < 6; i++) { float k = float(i), t = -.93 + k * .35, g = 1.06 - k * .07; vec2 n = vec2(-cos(t), sin(t)), u = vec2(sin(t), cos(t)), o = c + 1.18 * n;
    m = min(m, leaf(p, o, normalize(u * .70 + n * .72), .55, g)); vec2 n2 = vec2(-cos(t + .13), sin(t + .13)), u2 = vec2(sin(t + .13), cos(t + .13)); m = min(m, leaf(p, c + 1.18 * n2, normalize(u2 * .74 - n2 * .68), -.45, g * .92)); }
  float t = 1.02; m = min(m, leaf(p, c + 1.18 * vec2(-cos(t), sin(t)), vec2(sin(t), cos(t)), .3, .72));
  return vec2(m, 1.);
}
`,
  // the tracks
  tick: `vec2 map(vec3 p) { vec3 q = p - vec3(0., 1.22, 0.); return vec2(slab(q.z, min(line(q.xy, vec2(-.80, .04), vec2(-.26, -.52)), line(q.xy, vec2(-.26, -.52), vec2(.84, .66))) - .28, .27, .16), 1.); }
`,
  heart: `float field(vec3 p) { return dot(p, p * vec3(1., 1., 2.4)) - 1. - p.y * pow(p.x * p.x + .1125 * p.z * p.z + .0004, .33333); } // the heart surface of Taubin, y up
vec2 map(vec3 p) {
  vec3 q = (p - vec3(0., 1.12, 0.)) / 1.04; float f = field(q); vec2 e = vec2(.004, 0.); vec3 g = vec3(field(q + e.xyy) - f, field(q + e.yxy) - f, field(q + e.yyx) - f) / .004; return vec2(f / max(length(g), 1.2) * .8, 1.);
}
`,
  gears: `float gear(vec2 p, float R, float k, float tall, float wide, float hole) { float w = 6.2831853 / k, a = mod(atan(p.y, p.x) + w * .5, w) - w * .5, l = length(p); vec2 t = l * vec2(cos(a), sin(a)) - vec2(R, 0.); t.y = abs(t.y) + max(t.x, 0.) * .22; return max(smin(l - R, box(t, vec2(tall, wide), .03), .05), hole - l); }
vec2 map(vec3 p) {
  vec3 q = p - vec3(0., 1.22, 0.), a = q - vec3(-.30, -.26, 0.), b = q - vec3(.74, .76, .02); float l = length(a.xy);
  float m = slab(a.z, gear(spin(a.xy, .12), .66, 10., .21, .12, .27), .20, .05); m = max(m, -(length(vec2(l - .49, abs(a.z) - .21)) - .075)); m = min(m, slab(a.z, abs(l - .33) - .07, .26, .05));
  float k = slab(b.z, gear(spin(b.xy, .30), .36, 8., .16, .085, .15), .17, .05); return m < k ? vec2(m, 1.) : vec2(k, 0.);
}
`,
  // the tests
  plug: `vec2 map(vec3 p) {
  vec3 q = (p - vec3(.36, 1.40, 0.)) / .86; q.xy = spin(q.xy, -.72); vec3 s = vec3(abs(q.x), q.yz);
  float m = min(block(q - vec3(0., .02, 0.), vec3(.44, .36, .36), .09), block(q - vec3(0., .42, 0.), vec3(.56, .085, .46), .06)); m = min(m, rod(s - vec3(.25, .80, 0.), .115, .34, .05));
  float b = min(rod(q - vec3(0., -.44, 0.), .27, .13, .04), rod(q - vec3(0., -.62, 0.), .19, .12, .04));
  vec2 c = q.xy - vec2(-.55, -.74); float a = clamp(atan(c.y, c.x), -2.3, 0.); b = min(b, length(vec2(length(c - .55 * vec2(cos(a), sin(a))), q.z)) - .105);
  return m < b ? vec2(m * .86, 1.) : vec2(b * .86, 0.);
}
`,
  lock: `vec2 map(vec3 p) {
  vec3 q = p - vec3(0., 1.22, 0.); vec2 u = vec2(abs(q.x), q.y - .34); float ring = u.y > 0. ? abs(length(u) - .50) : abs(u.x - .50) + max(-u.y - .45, 0.);
  float m = length(vec2(ring, q.z)) - .135; vec3 b = q + vec3(0., .46, 0.); m = min(m, slab(b.z, box(b.xy, vec2(.86, .64), .20), .36 + .05 * swell(b.xy), .10));
  float k = slab(b.z, min(length(b.xy - vec2(0., .13)) - .17, box(b.xy + vec2(0., .13), vec2(.075 - .10 * (b.y + .13), .24), .03)), .43, .03); return m < k ? vec2(m, 1.) : vec2(k, 0.);
}
`,
  // the side quest: a box and its lid, a ribbon both ways around them and a bow of two loops
  gift: `float loop(vec3 q, float side) { vec2 u = spin(vec2(q.x * side, q.y) - vec2(.05, .40), .62) - vec2(.44, 0.); float e = (length(u / vec2(.45, .25)) - 1.) * .25; return slab(q.z, abs(e) - .045, .17 - .05 * smoothstep(.0, -.44, u.x), .035); }
vec2 map(vec3 p) {
  vec3 q = p - vec3(0., 1.06, 0.), b = q + vec3(0., .42, 0.), l = q - vec3(0., .22, 0.); float round = .05 * swell(q.xy * .9) * swell(q.zy * .9);
  float body = block(b, vec3(.80, .52, .80), .07) - round, lid = block(l, vec3(.90, .17, .90), .07) - round, m = min(body, lid);
  float way = min(abs(q.x), abs(q.z)) - .17, k = max(min(body, lid) - .03, way); k = min(k, min(loop(q, 1.), loop(q, -1.))); k = min(k, (length((q - vec3(0., .47, 0.)) / vec3(.17, .15, .21)) - 1.) * .15);
  return m < k ? vec2(m, 1.) : vec2(k, 0.);
}
`,
  // the six steps
  signup: `vec2 map(vec3 p) {
  vec3 q = p - vec3(-.20, 1.22, 0.); float m = length(q - vec3(0., .62, 0.)) - .43; vec3 u = (q + vec3(0., 1.0, 0.)) / vec3(.88, .92, .62); float e = (length(u) - 1.) * .62, f = -q.y - 1.0; vec2 g = vec2(e, f) + .07; m = min(m, length(max(g, 0.)) + min(max(g.x, g.y), 0.) - .07);
  vec2 k = q.xy - vec2(1.02, .42); float b = slab(q.z, min(box(k, vec2(.32, .105), .03), box(k, vec2(.105, .32), .03)), .13, .04); return m < b ? vec2(m, 1.) : vec2(b, 0.);
}
`,
  workshops: `vec2 map(vec3 p) {
  vec3 q = p - vec3(0., 1.50, 0.); float m = slab(q.z, box(q.xy, vec2(1.16, .78), .14), .13, .06); m = min(m, rod(q + vec3(0., 1.02, 0.), .10, .30, .03)); m = min(m, rod(q + vec3(0., 1.33, 0.), .52, .07, .05));
  float b = slab(q.z, box(q.xy, vec2(1.03, .65), .06), .155, .02); vec2 t = vec2(q.x + .05, abs(q.y)); float tri = max(dot(t, vec2(.5, .8660254)) - .19, -t.x - .20); m = min(m, slab(q.z, tri - .04, .24, .05));
  return m < b ? vec2(m, 1.) : vec2(b, 0.);
}
`,
  kickoff: `vec2 map(vec3 p) {
  vec3 q = p - vec3(.10, 1.32, 0.); q.xy = spin(q.xy, -.60); q.xz = spin(q.xz, turn); vec3 w = third(q); vec2 v = vec2(length(q.xz), abs(q.y)); const float d = 1.264, b = 1.24; float body = (v.y - b) * d > v.x * b ? length(v - vec2(0., b)) : length(v + vec2(d, 0.)) - 1.7707; float m = max(body, -q.y - .78);
  float k = min(rod(q + vec3(0., .84, 0.), .25, .09, .03), length(w - vec3(0., .24, .40)) - .17); m = min(m, length(vec2(length(w.xy - vec2(0., .24)) - .20, w.z - .43)) - .055);
  float a = mod(atan(q.z, q.x) - .52 + 1.0471976, 2.0943951) - 1.0471976, l = length(q.xz); vec2 f = vec2(l * cos(a), q.y); float fin = max(max(f.x - .92, dot(f - vec2(.36, -.02), vec2(.58, .81))), -dot(f - vec2(.36, -.86), vec2(.40, .92))); k = min(k, slab(l * sin(a), max(fin, .2 - f.x), .05, .03));
  return m < k ? vec2(m, 1.) : vec2(k * .9, 0.);
}
`,
  firsttest: `vec2 map(vec3 p) {
  vec3 q = p - vec3(0., 1.22, 0.); q.xz = spin(q.xz, turn); vec3 w = third(q); vec2 c = vec2(length(q.xz), q.y); float cone = max(dot(c - vec2(.24, .26), vec2(.866, .5)), -c.y - 1.02) , r = .10; vec2 e = vec2(dot(c - vec2(.24, .26), vec2(.866, .5)), -c.y - 1.02) + r; cone = length(max(e, 0.)) + min(max(e.x, e.y), 0.) - r;
  float m = smin(cone, rod(q - vec3(0., .52, 0.), .24, .56, .02), .12); m = min(m, length(vec2(c.x - .27, c.y - 1.07)) - .085); float mat = q.y < -.30 + .0 * q.x ? 0. : 1.; m = min(m, length(vec2(c.x - .585, c.y + .30)) - .035);
  float b = min(length(w - vec3(-.12, -.60, .72)) - .11, min(length(w - vec3(.24, -.76, .78)) - .075, length(w - vec3(.10, -.42, .62)) - .06)); if (b < m) return vec2(b, 1.); if (abs(length(vec2(c.x - .585, c.y + .30)) - .035 - m) < .001) mat = 1.; return vec2(m, mat);
}
`,
  submit: `vec2 map(vec3 p) {
  vec3 q = p - vec3(0., 1.22, 0.); vec3 A = vec3(1.10, .96, 0.), C = vec3(-.16, -.24, .34); float m = min(sheet(q, A, vec3(-1.18, .22, -.16), C), sheet(q, A, C + vec3(.10, -.09, -.02), vec3(.26, -1.12, -.30))) - .032;
  float b = sheet(q, A, C + vec3(.02, -.03, -.05), vec3(-.36, -.94, -.34)) - .028; return m < b ? vec2(m, 1.) : vec2(b, 0.);
}
`,
  demoday: `vec2 map(vec3 p) {
  vec3 q = p - vec3(-.02, 1.20, 0.); q.xy = spin(q.xy, -.58); q.xz = spin(q.xz, turn); vec3 h = q - vec3(0., .80, 0.); float l = length(h), a = atan(h.z, h.x), t = acos(clamp(h.y / l, -1., 1.)); float m = (l - .46 + .022 * smoothstep(-.2, .9, sin(a * 12. + t * 9.) * sin(a * 12. - t * 9.)) * sin(t)) * .6;
  m = min(m, rod(q - vec3(0., .42, 0.), .40, .075, .05)); vec2 c = vec2(length(q.xz), q.y + .42); float b = max((c.x - .245 - .115 * c.y) * .99, abs(c.y) - .76); m = min(m, rod(q + vec3(0., 1.22, 0.), .175, .07, .04)); m = min(m, block(vec3(q.xy, abs(q.z)) - vec3(0., -.05, .29), vec3(.075, .15, .06), .03));
  return m < b ? vec2(m, 1.) : vec2(b, 0.);
}
`,
  // good to know, and the lists of the test pages
  gavel: `vec2 map(vec3 p) {
  vec3 q = p - vec3(-.22, 1.80, 0.); q.xy = spin(q.xy, -.96); vec3 e = vec3(q.x, abs(q.y), q.z), h = q.yxz;
  float m = min(rod(q, .38, .62, .05), rod(e - vec3(0., .66, 0.), .47, .14, .06)); m = min(m, min(rod(h - vec3(0., .43, 0.), .15, .07, .04), rod(h - vec3(0., 1.66, 0.), .135, .09, .05)));
  float b = min(rod(e - vec3(0., .42, 0.), .42, .06, .03), rod(h - vec3(0., 1.04, 0.), .095, .62, .03)); vec3 k = p - vec3(-.58, .13, .30); m = min(m, rod(k, .60, .12, .06)); b = min(b, rod(k - vec3(0., .14, 0.), .45, .05, .03));
  return m < b ? vec2(m, 1.) : vec2(b, 0.);
}
`,
  envelope: `vec2 map(vec3 p) {
  vec3 q = p - vec3(0., 1.22, 0.); vec2 a = vec2(abs(q.x), q.y), c = q.xy + vec2(0., .13); float m = slab(q.z, box(q.xy, vec2(1.16, .80), .12), .17 + .05 * swell(q.xy), .07);
  float t = max(max(q.y - .64, a.x - 1.0), dot(a + vec2(0., .22), vec2(.628, -.778))), b = min(slab(q.z, t - .02, .24, .02), slab(q.z, line(a, vec2(.30, -.08), vec2(1.0, -.65)) - .026, .235, .02)); m = min(m, slab(q.z, t + .05, .25 + .06 * swell(q.xy), .05));
  b = min(b, slab(q.z, length(c) - .29, .33, .04)); m = min(m, slab(q.z, length(c) - .20, .40, .07)); return m < b ? vec2(m, 1.) : vec2(b, 0.);
}
`,
  // the badge of a hackathon judge
  badge: `vec2 map(vec3 p) {
  vec3 q = p - vec3(0., 1.22, 0.); vec2 c = q.xy - vec2(0., .32), a = vec2(abs(q.x), q.y); float w = atan(c.x, c.y);
  float m = slab(q.z, (length(c) - .84 - .035 * cos(w * 12.)) * .8, .16, .07), b = slab(q.z, length(c) - .62, .20 + .03 * swell(c), .03); m = min(m, slab(q.z, star(c - vec2(0., -.01), .47, 3.2) * .9 - .03, .32, .07));
  vec2 t = spin(a - vec2(.30, -.62), -.30); float tail = max(box(t, vec2(.23, .56), .02), -(t.y + .40 + abs(t.x) * .9) * .72); b = min(b, slab(q.z + .06, tail, .07, .03));
  return m < b ? vec2(m, 1.) : vec2(b, 0.);
}
`,
  shield: `vec2 map(vec3 p) {
  vec3 q = p - vec3(0., 1.24, 0.); vec2 a = vec2(abs(q.x), q.y), e = vec2(a.y > .2 ? a.x - .92 : length(a - vec2(-.5305, .2)) - 1.4505, dot(a - vec2(0., 1.08), vec2(.12, .993))) + .10; float o = length(max(e, 0.)) + min(max(e.x, e.y), 0.) - .10;
  float m = slab(q.z, o, .24, .08), b = slab(q.z, o + .19, .255, .02); m = min(m, slab(q.z, min(line(q.xy, vec2(-.40, .0), vec2(-.10, -.32)), line(q.xy, vec2(-.10, -.32), vec2(.42, .38))) - .13, .38, .08));
  return m < b ? vec2(m, 1.) : vec2(b, 0.);
}
`,
};
