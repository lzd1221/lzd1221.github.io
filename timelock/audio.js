// TIMELOCK · procedural WebAudio SFX (no music, no external files)
export class SFX {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.noiseBuf = null;
    this.volume = 0.5;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.volume;
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.knee.value = 18;
      comp.ratio.value = 5;
      comp.attack.value = 0.002;
      comp.release.value = 0.18;
      this.master.connect(comp);
      comp.connect(this.ctx.destination);
      const len = Math.floor(this.ctx.sampleRate * 1.2);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuf = buf;
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    } catch (e) {
      this.ctx = null;
      this.master = null;
    }
  }

  ok() {
    return !!(this.ctx && this.master && this.ctx.state !== 'closed');
  }

  tone({ type = 'sine', f0 = 440, f1 = f0, dur = 0.12, vol = 0.25, when = 0 }) {
    if (!this.ok()) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime + when;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(Math.max(20, f0), t0);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + dur);
    const a = Math.min(0.015, dur * 0.25);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(Math.max(0.0002, vol), t0 + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g);
    g.connect(this.master);
    o.start(t0);
    o.stop(t0 + dur + 0.03);
  }

  noise({ dur = 0.12, vol = 0.2, type = 'highpass', f0 = 1200, f1 = null, q = 0.8, when = 0, rate = 1 }) {
    if (!this.ok() || !this.noiseBuf) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime + when;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.playbackRate.value = rate;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.setValueAtTime(Math.max(30, f0), t0);
    if (f1) filter.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t0 + dur);
    filter.Q.value = q;
    const g = ctx.createGain();
    const a = Math.min(0.01, dur * 0.2);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(Math.max(0.0002, vol), t0 + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.master);
    try { src.start(t0, Math.random() * 0.5); } catch (e) { src.start(t0); }
    src.stop(t0 + dur + 0.03);
  }

  play(name) {
    if (!this.ok()) return;
    switch (name) {
      case 'shoot':
        this.noise({ dur: 0.11, vol: 0.34, type: 'bandpass', f0: 1700, f1: 700, q: 0.7 });
        this.noise({ dur: 0.035, vol: 0.28, type: 'highpass', f0: 3600, q: 0.5 });
        this.tone({ type: 'triangle', f0: 190, f1: 62, dur: 0.13, vol: 0.38 });
        this.tone({ type: 'square', f0: 820, f1: 320, dur: 0.05, vol: 0.08 });
        break;
      case 'freezeMiss':
        this.tone({ type: 'sine', f0: 900, f1: 1500, dur: 0.12, vol: 0.1 });
        this.noise({ dur: 0.06, vol: 0.06, type: 'highpass', f0: 4200 });
        break;
      case 'freeze':
        this.tone({ type: 'sine', f0: 1650, f1: 360, dur: 0.32, vol: 0.26 });
        this.tone({ type: 'triangle', f0: 2300, f1: 1250, dur: 0.24, vol: 0.11, when: 0.02 });
        this.noise({ dur: 0.22, vol: 0.13, type: 'bandpass', f0: 4200, f1: 900, q: 2.5 });
        this.tone({ type: 'sine', f0: 130, f1: 52, dur: 0.3, vol: 0.3 });
        break;
      case 'unfreeze':
        this.tone({ type: 'triangle', f0: 260, f1: 860, dur: 0.2, vol: 0.16 });
        this.noise({ dur: 0.16, vol: 0.1, type: 'bandpass', f0: 1100, f1: 2600, q: 1.4 });
        break;
      case 'denied':
        this.tone({ type: 'square', f0: 150, f1: 110, dur: 0.09, vol: 0.11 });
        this.tone({ type: 'square', f0: 120, f1: 88, dur: 0.12, vol: 0.11, when: 0.1 });
        break;
      case 'impact':
        this.noise({ dur: 0.05, vol: 0.13, type: 'highpass', f0: 2600, q: 0.8 });
        this.tone({ type: 'square', f0: 420, f1: 170, dur: 0.05, vol: 0.08 });
        break;
      case 'armor':
        this.noise({ dur: 0.07, vol: 0.14, type: 'highpass', f0: 3400, q: 1.5 });
        this.tone({ type: 'triangle', f0: 1350, f1: 900, dur: 0.09, vol: 0.12 });
        this.tone({ type: 'sine', f0: 2600, f1: 1900, dur: 0.07, vol: 0.06, when: 0.02 });
        break;
      case 'target':
        this.tone({ type: 'triangle', f0: 520, f1: 1040, dur: 0.16, vol: 0.2 });
        this.noise({ dur: 0.12, vol: 0.12, type: 'bandpass', f0: 1500, f1: 3200, q: 1.2 });
        break;
      case 'shatter':
        this.noise({ dur: 0.3, vol: 0.3, type: 'bandpass', f0: 2600, f1: 380, q: 0.9 });
        this.tone({ type: 'square', f0: 300, f1: 58, dur: 0.3, vol: 0.2 });
        this.tone({ type: 'sine', f0: 1900, f1: 600, dur: 0.26, vol: 0.12, when: 0.01 });
        this.noise({ dur: 0.2, vol: 0.1, type: 'highpass', f0: 5200, q: 0.8, when: 0.06 });
        break;
      case 'enemyShoot':
        this.tone({ type: 'sawtooth', f0: 620, f1: 190, dur: 0.2, vol: 0.11 });
        this.noise({ dur: 0.08, vol: 0.07, type: 'bandpass', f0: 1400, q: 1 });
        break;
      case 'hurt':
        this.tone({ type: 'square', f0: 150, f1: 58, dur: 0.24, vol: 0.22 });
        this.noise({ dur: 0.18, vol: 0.2, type: 'lowpass', f0: 1400, f1: 300, q: 0.8 });
        break;
      case 'reload':
        this.noise({ dur: 0.05, vol: 0.2, type: 'bandpass', f0: 2100, q: 2 });
        this.tone({ type: 'square', f0: 240, f1: 130, dur: 0.05, vol: 0.1 });
        this.noise({ dur: 0.06, vol: 0.22, type: 'bandpass', f0: 1500, q: 2, when: 0.55 });
        this.tone({ type: 'triangle', f0: 320, f1: 520, dur: 0.08, vol: 0.12, when: 0.57 });
        break;
      case 'reloadDone':
        this.noise({ dur: 0.05, vol: 0.16, type: 'bandpass', f0: 2600, q: 2 });
        break;
      case 'empty':
        this.tone({ type: 'square', f0: 900, f1: 620, dur: 0.04, vol: 0.1 });
        this.noise({ dur: 0.04, vol: 0.1, type: 'highpass', f0: 3000 });
        break;
      case 'checkpoint':
        this.tone({ type: 'sine', f0: 740, f1: 740, dur: 0.16, vol: 0.18 });
        this.tone({ type: 'sine', f0: 1110, f1: 1110, dur: 0.26, vol: 0.16, when: 0.11 });
        this.tone({ type: 'triangle', f0: 1480, f1: 1480, dur: 0.22, vol: 0.06, when: 0.2 });
        break;
      case 'ready':
        this.tone({ type: 'triangle', f0: 520, f1: 780, dur: 0.18, vol: 0.16 });
        this.tone({ type: 'triangle', f0: 780, f1: 1040, dur: 0.22, vol: 0.14, when: 0.12 });
        break;
      case 'ui':
        this.tone({ type: 'triangle', f0: 880, f1: 1180, dur: 0.08, vol: 0.14 });
        break;
      case 'mirror':
        this.noise({ dur: 0.16, vol: 0.12, type: 'bandpass', f0: 900, f1: 2200, q: 1.2 });
        this.tone({ type: 'sine', f0: 1100, f1: 1480, dur: 0.12, vol: 0.1 });
        break;
      case 'laser':
        this.tone({ type: 'sawtooth', f0: 180, f1: 880, dur: 0.6, vol: 0.12 });
        this.tone({ type: 'sine', f0: 900, f1: 1800, dur: 0.55, vol: 0.14, when: 0.08 });
        this.noise({ dur: 0.6, vol: 0.1, type: 'bandpass', f0: 1500, f1: 4200, q: 2, when: 0.05 });
        break;
      case 'door':
        this.noise({ dur: 0.9, vol: 0.2, type: 'lowpass', f0: 420, f1: 120, q: 0.6 });
        this.tone({ type: 'sawtooth', f0: 62, f1: 44, dur: 0.9, vol: 0.16 });
        break;
      case 'reflect':
        this.noise({ dur: 0.28, vol: 0.22, type: 'bandpass', f0: 700, f1: 3600, q: 1.4 });
        this.tone({ type: 'sawtooth', f0: 420, f1: 1500, dur: 0.24, vol: 0.16 });
        this.tone({ type: 'sine', f0: 1600, f1: 2400, dur: 0.18, vol: 0.1, when: 0.04 });
        break;
      case 'bossWake':
        this.tone({ type: 'sawtooth', f0: 74, f1: 46, dur: 1.4, vol: 0.26 });
        this.tone({ type: 'square', f0: 196, f1: 147, dur: 0.45, vol: 0.08, when: 0.1 });
        this.tone({ type: 'square', f0: 196, f1: 147, dur: 0.45, vol: 0.08, when: 0.75 });
        break;
      case 'bossAlarm':
        this.tone({ type: 'square', f0: 520, f1: 520, dur: 0.16, vol: 0.08 });
        this.tone({ type: 'square', f0: 390, f1: 390, dur: 0.18, vol: 0.08, when: 0.18 });
        break;
      case 'bossHit':
        this.tone({ type: 'sine', f0: 120, f1: 36, dur: 0.7, vol: 0.5 });
        this.noise({ dur: 0.55, vol: 0.36, type: 'lowpass', f0: 2200, f1: 200, q: 0.8 });
        this.tone({ type: 'sawtooth', f0: 260, f1: 60, dur: 0.4, vol: 0.16 });
        this.tone({ type: 'sine', f0: 1320, f1: 660, dur: 0.5, vol: 0.08, when: 0.03 });
        break;
      case 'missile':
        this.noise({ dur: 0.45, vol: 0.22, type: 'bandpass', f0: 520, f1: 1500, q: 1.1 });
        this.tone({ type: 'sawtooth', f0: 130, f1: 320, dur: 0.42, vol: 0.12 });
        break;
      case 'victory':
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
          this.tone({ type: 'triangle', f0: f, f1: f, dur: 0.5, vol: 0.15, when: i * 0.16 });
          this.tone({ type: 'sine', f0: f / 2, f1: f / 2, dur: 0.72, vol: 0.1, when: i * 0.16 });
        });
        break;
      case 'death':
        this.tone({ type: 'sawtooth', f0: 280, f1: 42, dur: 0.8, vol: 0.22 });
        this.noise({ dur: 0.7, vol: 0.18, type: 'lowpass', f0: 900, f1: 140, q: 0.7 });
        break;
      default:
        break;
    }
  }
}
