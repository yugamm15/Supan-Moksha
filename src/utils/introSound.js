/**
 * Palace-door intro sound, synthesised live with the Web Audio API
 * (no audio files to download).
 *
 *  • unlatch()  — a heavy brass latch: a low thud plus a metallic clank
 *  • creak()    — two old wooden doors swinging, left and right in stereo
 *  • shehnai()  — a short shehnai phrase over a soft drone
 *
 * Browsers only allow sound after the visitor has tapped or pressed a key.
 * Until then the context stays "suspended" and every cue is silently skipped.
 * unlock() should be called from a tap / key handler.
 */

const SA = 349.23; // F4 — the tonic ("Sa") of the shehnai phrase
const semis = (n) => SA * Math.pow(2, n / 12);

function makeImpulse(ctx, seconds = 2.6, decay = 2.4) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
  }
  return buf;
}

/** Stick-slip pulse train: the physical source of a creaking hinge. */
function makeCreakBuffer(ctx, seconds, seed) {
  const sr = ctx.sampleRate;
  const len = Math.floor(sr * seconds);
  const buf = ctx.createBuffer(1, len, sr);
  const d = buf.getChannelData(0);
  let rnd = seed;
  const rand = () => {
    rnd = (rnd * 16807) % 2147483647;
    return rnd / 2147483647;
  };
  let t = 0;
  while (t < seconds) {
    const p = t / seconds;
    // pitch of the creak wanders: slow groan → faster squeal → slow again
    const rate = 18 + 70 * Math.sin(Math.PI * p) * (0.7 + 0.3 * Math.sin(t * 7 + seed)) + rand() * 12;
    const amp = Math.sin(Math.PI * Math.min(1, p * 1.25)) * (0.55 + rand() * 0.45);
    const start = Math.floor(t * sr);
    const burst = Math.floor(sr * 0.004);
    for (let i = 0; i < burst && start + i < len; i++) {
      d[start + i] += amp * Math.exp(-i / (burst * 0.25)) * (rand() * 2 - 1);
    }
    t += 1 / Math.max(rate, 8);
  }
  return buf;
}

export function createIntroSound() {
  const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
  if (!AC) {
    const noop = () => {};
    return { supported: false, state: 'closed', unlock: async () => false, setMuted: noop, unlatch: noop, creak: noop, shehnai: noop, fadeOut: noop, close: noop };
  }

  const ctx = new AC();
  const master = ctx.createGain();
  master.gain.value = 0.9;
  master.connect(ctx.destination);

  const bus = ctx.createGain();
  bus.connect(master);
  const verb = ctx.createConvolver();
  verb.buffer = makeImpulse(ctx);
  const wet = ctx.createGain();
  wet.gain.value = 0.32;
  bus.connect(verb);
  verb.connect(wet);
  wet.connect(master);

  const ready = () => ctx.state === 'running';

  function noiseBuffer(seconds) {
    const len = Math.floor(ctx.sampleRate * seconds);
    const b = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }

  function unlatch() {
    if (!ready()) return;
    const t = ctx.currentTime + 0.02;
    // low wooden thud
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(95, t);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.35);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.7, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
    o.connect(g).connect(bus);
    o.start(t);
    o.stop(t + 0.6);
    // brass clank — inharmonic partials
    [1180, 1873, 2690, 3410].forEach((f, i) => {
      const p = ctx.createOscillator();
      const pg = ctx.createGain();
      p.type = 'sine';
      p.frequency.value = f;
      pg.gain.setValueAtTime(0.0001, t + 0.03);
      pg.gain.exponentialRampToValueAtTime(0.06 / (i + 1), t + 0.035);
      pg.gain.exponentialRampToValueAtTime(0.0001, t + 0.35 + i * 0.05);
      p.connect(pg).connect(bus);
      p.start(t + 0.03);
      p.stop(t + 0.6);
    });
    // short click of the bolt
    const n = ctx.createBufferSource();
    n.buffer = noiseBuffer(0.08);
    const nf = ctx.createBiquadFilter();
    nf.type = 'bandpass';
    nf.frequency.value = 2400;
    nf.Q.value = 1.2;
    const ng = ctx.createGain();
    ng.gain.value = 0.25;
    n.connect(nf).connect(ng).connect(bus);
    n.start(t);
  }

  function creak(duration = 2.3) {
    if (!ready()) return;
    const t = ctx.currentTime + 0.02;
    [
      { pan: -0.55, seed: 17, delay: 0 },
      { pan: 0.55, seed: 91, delay: 0.12 },
    ].forEach(({ pan, seed, delay }) => {
      const src = ctx.createBufferSource();
      src.buffer = makeCreakBuffer(ctx, duration, seed);
      const out = ctx.createGain();
      out.gain.value = 0.55;
      // wood body resonances
      [
        { f: 420, q: 6, g: 1 },
        { f: 980, q: 8, g: 0.6 },
        { f: 1850, q: 10, g: 0.3 },
      ].forEach(({ f, q, g }) => {
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = f;
        bp.Q.value = q;
        const bg = ctx.createGain();
        bg.gain.value = g * 3;
        src.connect(bp).connect(bg).connect(out);
      });
      const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      if (panner) {
        panner.pan.value = pan;
        out.connect(panner).connect(bus);
      } else out.connect(bus);
      src.start(t + delay);
    });
  }

  let shehnaiNodes = [];
  function shehnai() {
    if (!ready()) return;
    const t0 = ctx.currentTime + 0.05;

    // phrase in a Yaman-like colour: [semitones from Sa, seconds, glide?]
    const phrase = [
      [-1, 0.5, false],
      [0, 1.0, true],
      [2, 0.34, false],
      [4, 0.34, false],
      [6, 0.3, false],
      [4, 0.3, false],
      [2, 0.28, false],
      [4, 0.45, false],
      [7, 1.25, true],
      [6, 0.26, false],
      [4, 0.3, false],
      [2, 0.32, false],
      [0, 1.6, true],
    ];
    const total = phrase.reduce((s, n) => s + n[1], 0);
    const end = t0 + total;

    // voice: saw + square, nasal formant filters, vibrato
    const voice = ctx.createGain();
    voice.gain.value = 0;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 320;
    const f1 = ctx.createBiquadFilter();
    f1.type = 'peaking';
    f1.frequency.value = 1350;
    f1.Q.value = 1.6;
    f1.gain.value = 9;
    const f2 = ctx.createBiquadFilter();
    f2.type = 'peaking';
    f2.frequency.value = 2900;
    f2.Q.value = 2;
    f2.gain.value = 5;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 4200;
    voice.connect(hp).connect(f1).connect(f2).connect(lp).connect(bus);

    const oscA = ctx.createOscillator();
    const oscB = ctx.createOscillator();
    oscA.type = 'sawtooth';
    oscB.type = 'square';
    oscB.detune.value = 4;
    const mixA = ctx.createGain();
    const mixB = ctx.createGain();
    mixA.gain.value = 0.6;
    mixB.gain.value = 0.25;
    oscA.connect(mixA).connect(voice);
    oscB.connect(mixB).connect(voice);

    const lfo = ctx.createOscillator();
    lfo.frequency.value = 5.6;
    const lfoDepth = ctx.createGain();
    lfoDepth.gain.value = 0;
    lfo.connect(lfoDepth);
    lfoDepth.connect(oscA.frequency);
    lfoDepth.connect(oscB.frequency);

    let t = t0;
    oscA.frequency.setValueAtTime(semis(phrase[0][0]), t);
    oscB.frequency.setValueAtTime(semis(phrase[0][0]), t);
    voice.gain.setValueAtTime(0, t);
    voice.gain.linearRampToValueAtTime(0.11, t + 0.12);
    phrase.forEach(([n, dur, glide], i) => {
      const f = semis(n);
      if (i > 0) {
        if (glide) {
          // meend — slide into the note
          oscA.frequency.setTargetAtTime(f, t, 0.07);
          oscB.frequency.setTargetAtTime(f, t, 0.07);
        } else {
          oscA.frequency.setValueAtTime(f, t);
          oscB.frequency.setValueAtTime(f, t);
          // tiny tonguing dip between notes
          voice.gain.setValueAtTime(0.11, t - 0.03);
          voice.gain.linearRampToValueAtTime(0.075, t);
          voice.gain.linearRampToValueAtTime(0.11, t + 0.05);
        }
      }
      // vibrato only blooms on long notes
      lfoDepth.gain.setValueAtTime(0, t);
      if (dur > 0.6) lfoDepth.gain.linearRampToValueAtTime(f * 0.012, t + dur * 0.7);
      t += dur;
    });
    voice.gain.setValueAtTime(0.11, end - 1.0);
    voice.gain.linearRampToValueAtTime(0, end);

    // drone: Sa + Pa, low and soft
    const drone = ctx.createGain();
    drone.gain.setValueAtTime(0, t0);
    drone.gain.linearRampToValueAtTime(0.05, t0 + 1.2);
    drone.gain.setValueAtTime(0.05, end - 0.6);
    drone.gain.linearRampToValueAtTime(0, end + 1.2);
    const dlp = ctx.createBiquadFilter();
    dlp.type = 'lowpass';
    dlp.frequency.value = 700;
    drone.connect(dlp).connect(bus);
    const droneOscs = [SA / 2, (SA * 1.5) / 2, SA].map((f) => {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = f;
      o.detune.value = (Math.random() - 0.5) * 6;
      o.connect(drone);
      return o;
    });

    [oscA, oscB, lfo, ...droneOscs].forEach((o) => {
      o.start(t0);
      o.stop(end + 1.4);
    });
    shehnaiNodes = [voice, drone];
  }

  function fadeOut(seconds = 1.2) {
    const t = ctx.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setValueAtTime(master.gain.value, t);
    master.gain.linearRampToValueAtTime(0, t + seconds);
  }

  function setMuted(m) {
    const t = ctx.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setTargetAtTime(m ? 0 : 0.9, t, 0.08);
  }

  async function unlock() {
    if (ctx.state === 'running') return true;
    try {
      await ctx.resume();
    } catch {
      /* still blocked */
    }
    return ctx.state === 'running';
  }

  function close() {
    shehnaiNodes = [];
    // let the reverb tail ring out before releasing the context
    setTimeout(() => ctx.close().catch(() => {}), 1600);
  }

  return {
    supported: true,
    get state() {
      return ctx.state;
    },
    unlock,
    setMuted,
    unlatch,
    creak,
    shehnai,
    fadeOut,
    close,
  };
}
