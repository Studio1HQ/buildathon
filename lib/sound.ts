/**
 * Site sounds, synthesised with Web Audio (no audio files).
 * One shared AudioContext: browsers only allow sound after the visitor has
 * clicked or tapped, so the first click creates it and later sounds reuse it.
 */
let ctx: AudioContext | null = null;
let unlocked = false;

// A tiny silent MP3. Playing it (looped, inaudible) moves iOS from the "ambient"
// audio session, which the silent switch mutes, to "playback", so Web Audio is heard.
const SILENCE =
  "data:audio/mp3;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU2LjM2LjEwMAAAAAAAAAAAAAAA//OEAAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAAEAAABIADAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV6urq6urq6urq6urq6urq6urq6urq6urq6v////////////////////////////////8AAAAATGF2YzU2LjQxAAAAAAAAAAAAAAAAJAAAAAAAAAAAASDs90hvAAAAAAAAAAAAAAAAAAAA//MUZAAAAAGkAAAAAAAAA0gAAAAATEFN//MUZAMAAAGkAAAAAAAAA0gAAAAARTMu//MUZAYAAAGkAAAAAAAAA0gAAAAAOTku//MUZAkAAAGkAAAAAAAAA0gAAAAANVVV";
let keepAlive: HTMLAudioElement | null = null;

/**
 * Called on the visitor's first tap or click (a real user gesture), which is
 * the only moment iOS Safari lets a page start audio.
 */
export function unlockAudio() {
  if (unlocked) return;
  unlocked = true;
  try {
    // Safari 17+: ask for the playback session directly.
    const nav = navigator as Navigator & { audioSession?: { type: string } };
    if (nav.audioSession) nav.audioSession.type = "playback";
  } catch {
    /* not supported */
  }
  try {
    keepAlive = new Audio(SILENCE);
    keepAlive.loop = true;
    keepAlive.setAttribute("playsinline", "");
    keepAlive.volume = 0.01;
    keepAlive.play().catch(() => {});
    document.addEventListener("visibilitychange", () => {
      if (!keepAlive) return;
      if (document.hidden) keepAlive.pause();
      else keepAlive.play().catch(() => {});
    });
  } catch {
    /* no HTML audio */
  }
  const c = audio();
  if (!c) return;
  // A one-sample silent buffer started inside the gesture finishes the unlock on older iOS.
  const buf = c.createBuffer(1, 1, c.sampleRate);
  const src = c.createBufferSource();
  src.buffer = buf;
  src.connect(c.destination);
  src.start(0);
}

/** The shared context. With create = false, returns it only if sound is already allowed. */
export function audio(create = true): AudioContext | null {
  try {
    if (!ctx && create) {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ctx = new AC();
    }
    if (ctx && ctx.state !== "running" && create) ctx.resume().catch(() => {});
    return ctx;
  } catch {
    return null;
  }
}

/** Run a sound now if audio is running, or as soon as the browser starts it. */
function whenRunning(play: (c: AudioContext) => void, create = true) {
  const c = audio(create);
  if (!c) return;
  if (c.state === "running") play(c);
  else if (create) c.resume().then(() => play(c)).catch(() => {});
}

function noiseBuffer(c: BaseAudioContext, seconds: number, power: number) {
  const len = Math.floor(c.sampleRate * seconds);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let n = 0; n < len; n++) d[n] = (Math.random() * 2 - 1) * Math.pow(1 - n / len, power);
  return buf;
}

/** Short "brick snap" for clicks. */
export function snap() {
  whenRunning(playSnap);
}

function playSnap(c: AudioContext) {
  const t = c.currentTime;
  const out = c.createGain();
  out.gain.value = 0.22;
  out.connect(c.destination);
  [0, 0.045].forEach((dt, i) => {
    const src = c.createBufferSource();
    src.buffer = noiseBuffer(c, 0.03, 6);
    const bp = c.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = i ? 2600 : 1800;
    bp.Q.value = 4;
    const g = c.createGain();
    g.gain.value = i ? 0.6 : 1;
    src.connect(bp).connect(g).connect(out);
    src.start(t + dt);
  });
  const osc = c.createOscillator();
  const og = c.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(240, t);
  osc.frequency.exponentialRampToValueAtTime(90, t + 0.07);
  og.gain.setValueAtTime(0.5, t);
  og.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
  osc.connect(og).connect(out);
  osc.start(t);
  osc.stop(t + 0.09);
}

/** Clicks on the New Year's Hack page: one crisp, dry click, like a good mouse button. No note, no echo. */
export function tap() {
  whenRunning(playTap);
}

const tapNoise = new WeakMap<BaseAudioContext, AudioBuffer>();
function playTap(c: BaseAudioContext) {
  const t = c.currentTime;
  const out = c.createGain();
  out.gain.value = 0.2;
  out.connect(c.destination);
  // the snap of the button: a few thousandths of a second of noise around 2.8 kHz
  const snapNoise = c.createBufferSource();
  const bp = c.createBiquadFilter();
  // the same noise every time, so every click sounds alike
  if (!tapNoise.has(c)) tapNoise.set(c, noiseBuffer(c, 0.014, 9));
  snapNoise.buffer = tapNoise.get(c)!;
  bp.type = "bandpass";
  bp.frequency.value = 2800;
  bp.Q.value = 0.9;
  snapNoise.connect(bp).connect(out);
  snapNoise.start(t);
  // the weight behind it: a low knock that is over before it can sound like a tone
  const knock = c.createOscillator();
  const kg = c.createGain();
  knock.type = "sine";
  knock.frequency.setValueAtTime(320, t);
  knock.frequency.exponentialRampToValueAtTime(140, t + 0.014);
  kg.gain.setValueAtTime(0.32, t);
  kg.gain.exponentialRampToValueAtTime(0.001, t + 0.016);
  knock.connect(kg).connect(out);
  knock.start(t);
  knock.stop(t + 0.018);
}

/**
 * ASMR brick build: close, soft, tactile clicks, like real plastic bricks
 * pressed onto studs, one per letter. No melody. Each brick is a crisp
 * "press" click, a softer "seat" click a few milliseconds later and a faint
 * low thud, with tiny variations so it feels physical, not mechanical.
 * `land(i)` is when letter i settles, in seconds from now.
 */
/** Clicks at land(i) seconds for each brick, and a closing clack at `end` seconds. */
export function buildSound(count: number, land: (i: number) => number, end: number, create = true) {
  // Safari starts a fresh context paused: wait for it (only after a real tap).
  whenRunning((c) => playBuild(c, count, land, end), create);
}

function playBuild(c: AudioContext, count: number, land: (i: number) => number, endAt: number) {
  const t0 = c.currentTime + 0.02;

  // Warm, close signal chain: gentle top-end roll-off and a soft compressor.
  const master = c.createGain();
  master.gain.value = 0.55;
  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 7000;
  const comp = c.createDynamicsCompressor();
  comp.threshold.value = -24;
  comp.ratio.value = 3;
  comp.attack.value = 0.002;
  comp.release.value = 0.08;
  master.connect(lp).connect(comp).connect(c.destination);

  // A short click: shaped noise through a resonant band, decaying in milliseconds.
  const click = (t: number, freq: number, q: number, gain: number, len: number) => {
    const src = c.createBufferSource();
    src.buffer = noiseBuffer(c, len, 10);
    const bp = c.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = freq;
    bp.Q.value = q;
    const hp = c.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 900;
    const g = c.createGain();
    g.gain.value = gain;
    src.connect(bp).connect(hp).connect(g).connect(master);
    src.start(t);
  };
  // The faint body of the brick seating: a very short low thud.
  const thud = (t: number, freq: number, gain: number) => {
    const o = c.createOscillator();
    o.type = "sine";
    o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(freq * 0.6, t + 0.04);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    o.connect(g).connect(master);
    o.start(t);
    o.stop(t + 0.06);
  };

  for (let i = 0; i < count; i++) {
    const jitter = (Math.random() - 0.5) * 0.012; // a few ms either way
    const vary = 1 + (Math.random() - 0.5) * 0.16; // +/- 8% tone
    const t = t0 + land(i) + jitter;
    click(t, 3400 * vary, 6, 0.55, 0.012); // press
    click(t + 0.018 + Math.random() * 0.008, 2300 * vary, 5, 0.3, 0.016); // seat
    thud(t, 170 * vary, 0.09);
  }

  // The last brick settles a touch fuller: one soft, rounded clack.
  const end = t0 + endAt;
  click(end, 1900, 4, 0.42, 0.03);
  click(end + 0.012, 2800, 5, 0.2, 0.02);
  thud(end, 140, 0.14);
}

/** A small bright room, so the popper sounds recorded rather than synthetic. */
const rooms = new WeakMap<BaseAudioContext, AudioBuffer>();
function room(c: BaseAudioContext) {
  let ir = rooms.get(c);
  if (!ir) {
    const len = Math.floor(c.sampleRate * 0.9);
    ir = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      let lp = 0;
      for (let n = 0; n < len; n++) {
        const k = n / len;
        const damp = 0.75 - 0.6 * k; // the tail gets darker, as in a real room
        lp += ((Math.random() * 2 - 1) - lp) * damp;
        d[n] = lp * Math.exp(-6.5 * k);
      }
    }
    rooms.set(c, ir);
  }
  return ir;
}

/**
 * One party popper, layered like a studio effect: a crisp snap, a round body, a
 * short low thump, a breath of air, then paper settling, all in a small room.
 * `pan` is -1 (left speaker) to 1 (right). Call it only when audio is running.
 */
export function popperSound(c: BaseAudioContext, pan: number) {
  const t = c.currentTime + 0.01;
  const vary = 0.94 + Math.random() * 0.12; // the pair never sound identical

  const out = c.createGain();
  out.gain.value = 0.42;
  const wet = c.createGain();
  wet.gain.value = 0.22;
  const verb = c.createConvolver();
  verb.buffer = room(c);
  const top = c.createBiquadFilter(); // takes the harsh edge off
  top.type = "highshelf";
  top.frequency.value = 7000;
  top.gain.value = -5;
  const comp = c.createDynamicsCompressor();
  comp.threshold.value = -12;
  comp.ratio.value = 4;
  comp.attack.value = 0.002;
  comp.release.value = 0.15;
  let dry: AudioNode = out;
  if (c.createStereoPanner) {
    const p = c.createStereoPanner();
    p.pan.value = pan * 0.5;
    out.connect(p);
    dry = p;
  }
  dry.connect(top);
  dry.connect(verb).connect(wet).connect(top);
  const level = c.createGain();
  level.gain.value = 3.6;
  top.connect(comp).connect(level).connect(c.destination);

  const noise = (at: number, len: number, power: number, type: BiquadFilterType, freq: number, q: number, gain: number, attack = 0) => {
    const src = c.createBufferSource();
    src.buffer = noiseBuffer(c, len, power);
    const f = c.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq * vary;
    f.Q.value = q;
    const g = c.createGain();
    if (attack) {
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(gain, at + attack);
    } else g.gain.value = gain;
    src.connect(f).connect(g).connect(out);
    src.start(at);
  };
  const tone = (from: number, to: number, len: number, gain: number) => {
    const o = c.createOscillator();
    const g = c.createGain();
    o.frequency.setValueAtTime(from * vary, t);
    o.frequency.exponentialRampToValueAtTime(to, t + len * 0.6);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g).connect(out);
    o.start(t);
    o.stop(t + len + 0.01);
  };

  noise(t, 0.022, 7, "highpass", 1800, 0.7, 0.85); // snap
  noise(t + 0.001, 0.11, 6, "bandpass", 780, 0.9, 1.3); // body
  tone(420, 130, 0.07, 0.5); // the hollow "pop" of the tube
  tone(150, 48, 0.2, 0.8); // thump
  noise(t + 0.015, 0.55, 3, "bandpass", 2600, 0.5, 0.13, 0.03); // air
  for (let i = 0; i < 26; i++) {
    const k = Math.random();
    noise(t + 0.18 + k * 1.5, 0.012 + Math.random() * 0.02, 4, "bandpass", 2800 + Math.random() * 3200, 1.6, (0.02 + Math.random() * 0.045) * (1 - k * 0.7)); // paper settling
  }
}

/**
 * A crowd clapping. Everyone has their own hands (a dull cupped palm or a bright
 * flat one), tempo, strength, distance and seat, and no two claps are the same:
 * people speed up, tire, miss a beat and stop one by one. Built once, then reused.
 */
const crowds = new WeakMap<BaseAudioContext, AudioBuffer>();
function crowd(c: BaseAudioContext) {
  const ready = crowds.get(c);
  if (ready) return ready;
  const sr = c.sampleRate;
  const secs = 6.4;
  const buf = c.createBuffer(2, Math.floor(sr * secs), sr);
  const L = buf.getChannelData(0);
  const R = buf.getChannelData(1);
  const TAU = 2 * Math.PI;

  // One recorded-style clap: skin contact, then the air pocket ringing between the palms
  const len = Math.floor(sr * 0.06);
  const clap = (low: number, high: number, bright: number, soft: number) => {
    const d = new Float32Array(len);
    const band = (f: number, pole: number, gain: number, decay: number) => {
      const a1 = 2 * pole * Math.cos((TAU * f) / sr), a2 = -pole * pole;
      let y1 = 0, y2 = 0;
      for (let n = 0; n < len; n++) {
        const t = n / sr;
        const x = (Math.random() * 2 - 1) * Math.min(1, t / 0.0006) * Math.exp(-t / decay);
        const y = x * (1 - pole) + a1 * y1 + a2 * y2;
        y2 = y1;
        y1 = y;
        d[n] += y * gain;
      }
    };
    band(low, 0.965, 1, 0.007);
    band(high, 0.9, bright, 0.0035);
    band(low * 1.3, 0.93, 0.16, 0.02); // the hand's short tail
    let lp = 0, peak = 0;
    for (let n = 0; n < len; n++) {
      lp += (d[n] - lp) * soft; // far-off claps lose their edge
      d[n] = lp * (1 - n / len);
      peak = Math.max(peak, Math.abs(d[n]));
    }
    for (let n = 0; n < len; n++) d[n] /= peak || 1;
    return d;
  };

  for (let p = 0; p < 84; p++) {
    const near = Math.pow(Math.random(), 2.6); // a few close by, most further back
    const cupped = Math.random() < 0.45;
    const low = cupped ? 480 + Math.random() * 420 : 850 + Math.random() * 750;
    const high = 1900 + Math.random() * 1900;
    const own = [0, 1, 2, 3].map(() => clap(low * (0.94 + Math.random() * 0.12), high * (0.9 + Math.random() * 0.2), (cupped ? 0.3 : 0.75) * (0.5 + near), 0.3 + near * 0.55));
    const level = 0.09 + near * 0.75;
    const pan = 0.5 + (Math.random() - 0.5) * (0.5 + near * 0.45);
    const late = Math.floor(sr * (0.0006 * (pan - 0.5))); // reaches one ear first
    let gap = 0.2 + Math.random() * 0.12;
    const stop = secs - 0.4 - Math.pow(Math.random(), 0.8) * 2.8;
    let t = 0.05 + Math.pow(Math.random(), 1.5) * 1.1;
    while (t < stop) {
      const tired = Math.min(1, (stop - t) / 0.8); // softer and slower at the end
      if (Math.random() > 0.03) {
        const d = own[Math.floor(Math.random() * 4)];
        const amp = level * (0.55 + Math.random() * 0.45) * (0.45 + 0.55 * tired);
        const at = Math.floor(t * sr);
        const l = amp * Math.sqrt(1 - pan), r = amp * Math.sqrt(pan);
        const al = at + Math.max(0, late), ar = at + Math.max(0, -late);
        for (let n = 0; n < len && Math.max(al, ar) + n < L.length; n++) {
          L[al + n] += d[n] * l;
          R[ar + n] += d[n] * r;
        }
      }
      gap = Math.max(0.17, Math.min(0.36, gap * (0.985 + Math.random() * 0.03)));
      t += gap * (0.93 + Math.random() * 0.14) * (1.25 - 0.25 * tired);
    }
  }
  // Even level whatever the random crowd; round off the odd stray peak
  let sum = 0;
  for (let n = 0; n < L.length; n++) sum += L[n] * L[n] + R[n] * R[n];
  const k = 0.13 / Math.sqrt(sum / (2 * L.length));
  for (let n = 0; n < L.length; n++) {
    L[n] = Math.tanh(L[n] * k);
    R[n] = Math.tanh(R[n] * k);
  }
  crowds.set(c, buf);
  return buf;
}

/** Build the room and the crowd ahead of time, so the burst itself never stutters. */
export function prepareCelebration(c: BaseAudioContext) {
  room(c);
  crowd(c);
}

/** Applause behind the poppers: swells in after `delay`, then dies away. Returns a function that stops it early. */
export function applause(c: BaseAudioContext, delay = 0) {
  const t = c.currentTime + delay;
  const src = c.createBufferSource();
  src.buffer = crowd(c);
  const soft = c.createBiquadFilter();
  soft.type = "lowpass";
  soft.frequency.value = 9000;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.7, t + 0.5);
  g.gain.setValueAtTime(0.7, t + 3.6);
  g.gain.exponentialRampToValueAtTime(0.001, t + 6.3);
  const verb = c.createConvolver();
  verb.buffer = room(c);
  const wet = c.createGain();
  wet.gain.value = 0.35;
  src.connect(soft).connect(g).connect(c.destination);
  g.connect(verb).connect(wet).connect(c.destination);
  src.start(t);
  return () => {
    const n = c.currentTime;
    g.gain.cancelScheduledValues(n);
    g.gain.setTargetAtTime(0, n, 0.08);
    try {
      src.stop(n + 0.5);
    } catch {
      /* already finished */
    }
  };
}
