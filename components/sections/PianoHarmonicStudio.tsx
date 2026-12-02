"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Volume2 } from "lucide-react";
import { PROFILE } from "@/data/profile";

interface PianoNote {
  note: string;
  freq: number;
  interval: string;
  keyHint: string;
  isBlack: boolean;
  leftPercent?: number;
}

const PIANO_NOTES: PianoNote[] = [
  { note: "C4", freq: 261.63, interval: "Unison (1:1)", keyHint: "A", isBlack: false },
  { note: "C#4", freq: 277.18, interval: "Minor 2nd", keyHint: "W", isBlack: true, leftPercent: 8.6 },
  { note: "D4", freq: 293.66, interval: "Major 2nd (9:8)", keyHint: "S", isBlack: false },
  { note: "D#4", freq: 311.13, interval: "Minor 3rd (6:5)", keyHint: "E", isBlack: true, leftPercent: 21.1 },
  { note: "E4", freq: 329.63, interval: "Major 3rd (5:4)", keyHint: "D", isBlack: false },
  { note: "F4", freq: 349.23, interval: "Perfect 4th (4:3)", keyHint: "F", isBlack: false },
  { note: "F#4", freq: 369.99, interval: "Tritone", keyHint: "T", isBlack: true, leftPercent: 46.1 },
  { note: "G4", freq: 392.0, interval: "Perfect 5th (3:2)", keyHint: "G", isBlack: false },
  { note: "G#4", freq: 415.3, interval: "Minor 6th", keyHint: "Y", isBlack: true, leftPercent: 58.6 },
  { note: "A4", freq: 440.0, interval: "Major 6th (5:3)", keyHint: "H", isBlack: false },
  { note: "A#4", freq: 466.16, interval: "Minor 7th", keyHint: "U", isBlack: true, leftPercent: 71.1 },
  { note: "B4", freq: 493.88, interval: "Major 7th (15:8)", keyHint: "J", isBlack: false },
  { note: "C5", freq: 523.25, interval: "Octave (2:1)", keyHint: "K", isBlack: false },
];

const WHITE_NOTES = PIANO_NOTES.filter((n) => !n.isBlack);
const BLACK_NOTES = PIANO_NOTES.filter((n) => n.isBlack);

export function PianoHarmonicStudio() {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const decayEndRef = useRef<number>(0);

  const [activeNote, setActiveNote] = useState<PianoNote>(PIANO_NOTES[0]);
  const [pressedKey, setPressedKey] = useState<string | null>(null);

  const drawFlatBaseline = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;

    if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.strokeStyle = "rgba(212, 155, 84, 0.28)";
    ctx.lineWidth = 1.25;
    ctx.stroke();
  }, []);

  const startWaveformLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const renderFrame = () => {
      const canvas = canvasRef.current;
      const analyser = analyserRef.current;
      if (!canvas || !analyser) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;

      if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
      }

      const bufferLength = analyser.fftSize;
      const dataArray = new Uint8Array(bufferLength);
      analyser.getByteTimeDomainData(dataArray);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const accent =
        getComputedStyle(document.documentElement)
          .getPropertyValue("--accent")
          .trim() || "#d49b54";

      ctx.lineWidth = 1.75;
      ctx.strokeStyle = accent;
      ctx.beginPath();

      const sliceWidth = width / bufferLength;
      let x = 0;
      for (let i = 0; i < bufferLength; i++) {
        const v = (dataArray[i] - 128) / 128;
        const y = height / 2 + v * (height * 1.45);
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
        x += sliceWidth;
      }
      ctx.stroke();

      if (performance.now() < decayEndRef.current) {
        rafRef.current = requestAnimationFrame(renderFrame);
      } else {
        rafRef.current = null;
        drawFlatBaseline();
      }
    };

    rafRef.current = requestAnimationFrame(renderFrame);
  }, [drawFlatBaseline]);

  useEffect(() => {
    drawFlatBaseline();
    window.addEventListener("resize", drawFlatBaseline);
    return () => {
      window.removeEventListener("resize", drawFlatBaseline);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        void audioCtxRef.current.close();
      }
    };
  }, [drawFlatBaseline]);

  const playNote = useCallback(
    (item: PianoNote) => {
      setActiveNote(item);
      setPressedKey(item.note);
      window.setTimeout(() => {
        setPressedKey((curr) => (curr === item.note ? null : curr));
      }, 220);

      if (typeof window === "undefined") return;
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioContextClass) return;

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContextClass();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        void ctx.resume();
      }

      if (!analyserRef.current) {
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 512;
        analyser.connect(ctx.destination);
        analyserRef.current = analyser;
      }

      const now = ctx.currentTime;
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(item.freq * 4.5, now);
      filter.frequency.exponentialRampToValueAtTime(item.freq * 1.4, now + 0.9);

      const fundamental = ctx.createOscillator();
      fundamental.type = "triangle";
      fundamental.frequency.setValueAtTime(item.freq, now);

      const overtone = ctx.createOscillator();
      overtone.type = "sine";
      overtone.frequency.setValueAtTime(item.freq * 2, now);

      const overtoneGain = ctx.createGain();
      overtoneGain.gain.setValueAtTime(0.18, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.22, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.15);

      fundamental.connect(filter);
      overtone.connect(overtoneGain);
      overtoneGain.connect(filter);
      filter.connect(gain);
      gain.connect(analyserRef.current);

      fundamental.start(now);
      overtone.start(now);
      fundamental.stop(now + 1.2);
      overtone.stop(now + 1.2);

      decayEndRef.current = performance.now() + 1250;
      startWaveformLoop();
    },
    [startWaveformLoop]
  );

  const handleContainerKeyDown = (event: React.KeyboardEvent) => {
    const key = event.key.toUpperCase();
    const matched = PIANO_NOTES.find((item) => item.keyHint === key);
    if (matched) {
      event.preventDefault();
      playNote(matched);
    }
  };

  return (
    <div
      tabIndex={0}
      onKeyDown={handleContainerKeyDown}
      aria-label="Interactive one-octave acoustic piano keyboard. Click keys or focus and press keys A through K to play."
      className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 focus:border-[var(--accent)]"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-[12px] text-[var(--text-muted)]">
            <Volume2 size={16} strokeWidth={1.5} className="text-[var(--accent)]" />
            <span>Acoustic study · C4–C5</span>
          </div>
          <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
            Tap any key (or press A–K) to hear synthesized acoustic tone and watch the live harmonic wave.
          </p>
        </div>

        <a
          href={PROFILE.links.piano}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-raised)] px-3 py-2 text-[13px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <span>trivmuse recordings</span>
          <ArrowUpRight size={14} strokeWidth={1.5} />
        </a>
      </div>

      {/* Live harmonic telemetry readout */}
      <div className="mt-4 grid grid-cols-2 gap-3 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-deep)] p-4 sm:grid-cols-3">
        <div>
          <p className="font-mono text-[11px] text-[var(--text-muted)]">Note</p>
          <p className="mt-1 font-mono text-[16px] font-medium tabular-nums text-[var(--text-primary)] sm:text-[18px]">
            {activeNote.note}
          </p>
        </div>
        <div>
          <p className="font-mono text-[11px] text-[var(--text-muted)]">
            Frequency
          </p>
          <p className="mt-1 whitespace-nowrap font-mono text-[16px] font-medium tabular-nums text-[var(--accent)] sm:text-[18px]">
            {activeNote.freq.toFixed(2)} Hz
          </p>
        </div>
        <div className="col-span-2 sm:col-span-1">
          <p className="font-mono text-[11px] text-[var(--text-muted)]">
            Interval
          </p>
          <p className="mt-1 font-mono text-[13px] font-medium text-[var(--text-secondary)]">
            {activeNote.interval}
          </p>
        </div>
      </div>

      {/* Live Web Audio Waveform Canvas */}
      <div className="mt-3 overflow-hidden rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-deep)] px-3 py-2">
        <canvas
          ref={canvasRef}
          aria-label="Live acoustic harmonic waveform oscilloscope"
          className="block h-12 w-full"
        />
      </div>

      {/* 1-Octave tactile keyboard */}
      <div className="relative mt-4 h-36 select-none overflow-hidden rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-deep)] p-2">
        <div className="grid h-full grid-cols-8 gap-1">
          {WHITE_NOTES.map((item) => {
            const isPressed = pressedKey === item.note;
            const isSelected = activeNote.note === item.note;
            return (
              <button
                key={item.note}
                type="button"
                onClick={() => playNote(item)}
                aria-label={`Play ${item.note} (${item.freq} Hz)`}
                className={`relative flex h-full flex-col items-center justify-end rounded-[6px] border pb-2 transition-colors duration-150 ${
                  isPressed
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                    : isSelected
                      ? "border-[var(--border-strong)] bg-[var(--bg-raised)] text-[var(--text-primary)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:bg-[var(--bg-raised)]"
                }`}
              >
                <span className="font-mono text-[11px] font-medium">
                  {item.note}
                </span>
                <span className="hidden font-mono text-[10px] opacity-70 sm:inline">
                  {item.keyHint}
                </span>
              </button>
            );
          })}
        </div>

        {/* Accidentals */}
        {BLACK_NOTES.map((item) => {
          const isPressed = pressedKey === item.note;
          return (
            <button
              key={item.note}
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                playNote(item);
              }}
              aria-label={`Play ${item.note} (${item.freq} Hz)`}
              style={{ left: `${item.leftPercent}%` }}
              className={`absolute top-2 z-10 flex h-[56%] w-[8.5%] flex-col items-center justify-end rounded-b-[6px] border pb-2 transition-colors duration-150 ${
                isPressed
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                  : "border-[var(--border-strong)] bg-[#0f0e0d] text-[#a39c91] hover:bg-[#23201c]"
              }`}
            >
              <span className="hidden font-mono text-[10px] sm:inline">
                {item.keyHint}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
