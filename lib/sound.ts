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

function noiseBuffer(c: AudioContext, seconds: number, power: number) {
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
