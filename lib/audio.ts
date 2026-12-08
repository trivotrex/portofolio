export type AudioListener = (enabled: boolean) => void;

interface WindowWithWebkitAudio extends Window {
  webkitAudioContext?: typeof AudioContext;
}

const SWEEP_COOLDOWN_MS = 450;

export class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private enabled = false;
  private lastSweepAt = 0;
  private activeTimers = new Set<number>();
  private listeners = new Set<AudioListener>();

  public isEnabled(): boolean {
    return this.enabled;
  }

  public subscribe(listener: AudioListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    this.listeners.forEach((listener) => listener(this.enabled));
  }

  public setEnabled(next: boolean): boolean {
    if (next === this.enabled) {
      return this.enabled;
    }

    if (next) {
      const ready = this.ensureContext();
      if (!ready) {
        this.enabled = false;
        this.notify();
        return false;
      }
      this.enabled = true;
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.setTargetAtTime(0.85, this.ctx.currentTime, 0.03);
      }
      this.notify();
      this.playClickConfirm();
      return true;
    }

    this.enabled = false;
    this.clearScheduledTimers();
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(0.0, this.ctx.currentTime, 0.025);
    }
    this.notify();
    return false;
  }

  public toggle(): boolean {
    return this.setEnabled(!this.enabled);
  }

  public dispose(): void {
    this.clearScheduledTimers();
    this.enabled = false;
    if (this.ctx && this.ctx.state !== "closed") {
      void this.ctx.close();
    }
    this.ctx = null;
    this.masterGain = null;
    this.compressor = null;
    this.noiseBuffer = null;
    this.notify();
  }

  private clearScheduledTimers(): void {
    if (typeof window === "undefined") return;
    this.activeTimers.forEach((timerId) => window.clearTimeout(timerId));
    this.activeTimers.clear();
  }

  private ensureContext(): boolean {
    if (typeof window === "undefined") return false;

    const win = window as WindowWithWebkitAudio;
    const AudioCtxCtor = window.AudioContext ?? win.webkitAudioContext;
    if (!AudioCtxCtor) return false;

    if (!this.ctx || this.ctx.state === "closed") {
      this.ctx = new AudioCtxCtor();
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.setValueAtTime(-16, this.ctx.currentTime);
      this.compressor.ratio.setValueAtTime(4, this.ctx.currentTime);

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.85, this.ctx.currentTime);

      this.masterGain.connect(this.compressor);
      this.compressor.connect(this.ctx.destination);
      this.noiseBuffer = this.buildNoiseBuffer(this.ctx);
    }

    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return true;
  }

  private buildNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * 0.6);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.963 * b1 + white * 0.2965164;
      b2 = 0.57 * b2 + white * 1.0526913;
      data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.18;
    }
    return buffer;
  }

  public playHoverTick(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(2200, now);
    osc.frequency.exponentialRampToValueAtTime(1400, now + 0.016);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.035, now + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.onended = () => {
      osc.disconnect();
      gain.disconnect();
    };
    osc.start(now);
    osc.stop(now + 0.022);
  }

  public playClickConfirm(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(1080, now);
    osc.frequency.exponentialRampToValueAtTime(540, now + 0.032);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.075, now + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.038);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.onended = () => {
      osc.disconnect();
      gain.disconnect();
    };
    osc.start(now);
    osc.stop(now + 0.045);
  }

  public playTransitionSweep(direction: 1 | -1 = 1, nowMs = Date.now()): void {
    if (!this.enabled || !this.ctx || !this.masterGain || !this.noiseBuffer) {
      return;
    }
    if (nowMs - this.lastSweepAt < SWEEP_COOLDOWN_MS) {
      return;
    }
    this.lastSweepAt = nowMs;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.Q.setValueAtTime(1.8, now);

    const startFreq = direction > 0 ? 180 : 620;
    const peakFreq = direction > 0 ? 840 : 420;
    const endFreq = direction > 0 ? 220 : 140;

    filter.frequency.setValueAtTime(startFreq, now);
    filter.frequency.exponentialRampToValueAtTime(peakFreq, now + 0.14);
    filter.frequency.exponentialRampToValueAtTime(endFreq, now + 0.36);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.07, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.onended = () => {
      src.disconnect();
      filter.disconnect();
      gain.disconnect();
    };
    src.start(now);
    src.stop(now + 0.4);
  }

  public playPianoOvertone(freqHz: number, velocity = 0.78): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const amp = Math.min(1, Math.max(0.15, velocity)) * 0.14;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.Q.setValueAtTime(0.7, now);
    filter.frequency.setValueAtTime(Math.min(5200, freqHz * 6.0), now);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(240, freqHz * 1.45),
      now + 1.15
    );

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(amp, now + 0.012);
    env.gain.exponentialRampToValueAtTime(amp * 0.35, now + 0.28);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);

    const partials: readonly {
      ratio: number;
      type: OscillatorType;
      level: number;
    }[] = [
      { ratio: 1, type: "triangle", level: 1.0 },
      { ratio: 2, type: "sine", level: 0.28 },
      { ratio: 3, type: "sine", level: 0.12 },
      { ratio: 4, type: "sine", level: 0.05 },
    ];

    partials.forEach((partial) => {
      const osc = ctx.createOscillator();
      const partialGain = ctx.createGain();
      osc.type = partial.type;
      osc.frequency.setValueAtTime(freqHz * partial.ratio, now);
      partialGain.gain.setValueAtTime(partial.level, now);

      osc.connect(partialGain);
      partialGain.connect(filter);
      osc.onended = () => {
        osc.disconnect();
        partialGain.disconnect();
      };
      osc.start(now);
      osc.stop(now + 1.5);
    });

    filter.connect(env);
    env.connect(this.masterGain);
  }

  public playChordArpeggio(
    frequencies: readonly number[],
    onNote?: (freq: number, index: number) => void,
    spacingMs = 115
  ): void {
    this.clearScheduledTimers();

    frequencies.forEach((freq, idx) => {
      if (idx === 0) {
        if (this.enabled) {
          this.playPianoOvertone(freq, 0.84);
        }
        onNote?.(freq, idx);
        return;
      }

      if (typeof window === "undefined") {
        onNote?.(freq, idx);
        return;
      }

      const timerId = window.setTimeout(() => {
        this.activeTimers.delete(timerId);
        if (this.enabled) {
          this.playPianoOvertone(freq, 0.72 - idx * 0.05);
        }
        onNote?.(freq, idx);
      }, idx * spacingMs);

      this.activeTimers.add(timerId);
    });
  }
}

export const audioEngine = new AudioEngine();
