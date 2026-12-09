"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Sound dock, attached to the nav beside Register.
 * Closed: a round button with sound bars (they move while music plays).
 * Hover or click: a small vertical panel opens with play/pause, three
 * colour dots to switch tracks, and close.
 * The music is generated live with Web Audio (no audio files): three short
 * looping tracks in the site's colours.
 */
type Note = { m: number; at: number; len: number; type: OscillatorType; gain: number };
type Track = { name: string; color: string; bpm: number; bars: number[][]; voice: (step: number, chord: number[]) => Note[] };

const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

const TRACKS: Track[] = [
  {
    name: "Lo-fi",
    color: "#2f8cff",
    bpm: 78,
    bars: [
      [53, 57, 60, 64],
      [52, 55, 59, 62],
      [50, 53, 57, 60],
      [48, 52, 55, 59],
    ],
    voice: (s, c) => {
      const n: Note[] = [];
      if (s % 8 === 0) c.forEach((m) => n.push({ m, at: 0, len: 7.5, type: "triangle", gain: 0.05 }));
      if (s % 4 === 0) n.push({ m: c[0] - 12, at: 0, len: 3, type: "sine", gain: 0.16 });
      if (s % 2 === 1) n.push({ m: c[(s >> 1) % 4] + 12, at: 0, len: 1, type: "sine", gain: 0.035 });
      return n;
    },
  },
  {
    name: "Chiptune",
    color: "#ff6fa8",
    bpm: 118,
    bars: [
      [60, 64, 67, 72],
      [57, 60, 64, 69],
      [53, 57, 60, 65],
      [55, 59, 62, 67],
    ],
    voice: (s, c) => {
      const n: Note[] = [{ m: c[s % 4] + (s % 8 >= 4 ? 12 : 0), at: 0, len: 0.8, type: "square", gain: 0.03 }];
      if (s % 4 === 0) n.push({ m: c[0] - 24, at: 0, len: 2, type: "triangle", gain: 0.12 });
      return n;
    },
  },
  {
    name: "Ambient",
    color: "#2fbf4a",
    bpm: 60,
    bars: [
      [57, 64, 67, 71],
      [53, 60, 64, 69],
      [55, 62, 67, 71],
      [52, 59, 64, 67],
    ],
    voice: (s, c) => {
      const n: Note[] = [];
      if (s % 8 === 0) c.forEach((m, i) => n.push({ m, at: i * 0.25, len: 8, type: "sine", gain: 0.05 }));
      if (s % 8 === 4) n.push({ m: c[3] + 12, at: 0, len: 3, type: "sine", gain: 0.025 });
      return n;
    },
  },
];

class Player {
  ctx: AudioContext;
  out: GainNode;
  timer = 0;
  step = 0;
  next = 0;
  track = 0;

  constructor() {
    this.ctx = new AudioContext();
    const lp = this.ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 3200;
    this.out = this.ctx.createGain();
    this.out.gain.value = 0.9;
    this.out.connect(lp).connect(this.ctx.destination);
  }

  play(track: number) {
    this.track = track;
    this.ctx.resume();
    this.stopTimer();
    this.step = 0;
    this.next = this.ctx.currentTime + 0.05;
    this.out.gain.cancelScheduledValues(this.ctx.currentTime);
    this.out.gain.setTargetAtTime(0.9, this.ctx.currentTime, 0.2);
    this.timer = window.setInterval(() => this.schedule(), 60);
  }

  pause() {
    this.out.gain.setTargetAtTime(0, this.ctx.currentTime, 0.12);
    this.stopTimer();
  }

  stopTimer() {
    clearInterval(this.timer);
    this.timer = 0;
  }

  schedule() {
    const t = TRACKS[this.track];
    const stepDur = 60 / t.bpm / 2; // eighth notes
    while (this.next < this.ctx.currentTime + 0.25) {
      const chord = t.bars[Math.floor(this.step / 8) % t.bars.length];
      for (const n of t.voice(this.step % 8, chord)) this.note(n, this.next + n.at * stepDur, n.len * stepDur);
      this.step++;
      this.next += stepDur;
    }
  }

  note(n: Note, at: number, len: number) {
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = n.type;
    o.frequency.value = hz(n.m);
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(n.gain, at + Math.min(0.04, len * 0.2));
    g.gain.exponentialRampToValueAtTime(0.0001, at + len);
    o.connect(g).connect(this.out);
    o.start(at);
    o.stop(at + len + 0.05);
  }
}

export function SoundDock() {
  const player = useRef<Player | null>(null);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [track, setTrack] = useState(0);

  useEffect(() => () => player.current?.stopTimer(), []);

  const get = () => (player.current ??= new Player());
  const toggle = () => {
    const p = get();
    if (playing) p.pause();
    else p.play(track);
    setPlaying(!playing);
  };
  const choose = (i: number) => {
    setTrack(i);
    get().play(i);
    setPlaying(true);
  };
  const close = () => {
    player.current?.pause();
    setPlaying(false);
    setOpen(false);
  };

  return (
    <div
      className={`dock${open ? " open" : ""}${playing ? " playing" : ""}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button type="button" className="dock-btn" aria-label={playing ? "Music playing. Open sound controls" : "Open sound controls"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span className="dock-bars" aria-hidden>
          <i />
          <i />
          <i />
          <i />
        </span>
      </button>
      <div className="dock-panel" role="group" aria-label="Sound">
        <button type="button" className="dock-play" onClick={toggle} aria-label={playing ? "Pause" : "Play"}>
          {playing ? (
            <svg viewBox="0 0 24 24" aria-hidden>
              <rect x="7" y="6" width="3.6" height="12" rx="1" fill="currentColor" />
              <rect x="13.4" y="6" width="3.6" height="12" rx="1" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M8.5 6.2v11.6a.8.8 0 0 0 1.2.7l9.2-5.8a.8.8 0 0 0 0-1.4L9.7 5.5a.8.8 0 0 0-1.2.7Z" fill="currentColor" />
            </svg>
          )}
        </button>
        {TRACKS.map((t, i) => (
          <button
            key={t.name}
            type="button"
            className={`dock-dot${track === i ? " on" : ""}`}
            style={{ "--c": t.color } as React.CSSProperties}
            onClick={() => choose(i)}
            aria-label={`Play ${t.name}`}
            title={t.name}
          />
        ))}
        <button type="button" className="dock-close" onClick={close} aria-label="Stop and close">
          <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M7 7l10 10M17 7 7 17" />
          </svg>
        </button>
      </div>
    </div>
  );
}
