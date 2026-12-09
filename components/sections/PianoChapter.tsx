"use client";

import dynamic from "next/dynamic";
import { useCallback, useRef, useState } from "react";
import { ArrowUpRight, Play, Volume2 } from "lucide-react";
import { PIANO_CHORDS, SITE_COPY } from "@/data/projects";
import { PROFILE } from "@/data/profile";
import { audioEngine } from "@/lib/audio";
import { useAudioEnabled } from "@/lib/hooks";
import { ScrambleText } from "@/components/hud/ScrambleText";
import type { DeviceTierConfig } from "@/types/portfolio";

const HarmonicWavePlane = dynamic(
  () =>
    import("@/components/canvas/HarmonicWavePlane").then(
      (mod) => mod.HarmonicWavePlane
    ),
  { ssr: false }
);

interface PianoChapterProps {
  tierConfig: DeviceTierConfig;
}

export function PianoChapter({ tierConfig }: PianoChapterProps) {
  const [selectedChordIdx, setSelectedChordIdx] = useState(0);
  const [activeNoteIdx, setActiveNoteIdx] = useState<number | null>(null);
  const [pulseSignal, setPulseSignal] = useState(0);
  const soundEnabled = useAudioEnabled();

  const pointerRef = useRef<{ x: number; y: number }>({ x: 0.5, y: 0.5 });
  const chord = PIANO_CHORDS[selectedChordIdx] ?? PIANO_CHORDS[0];

  const triggerArpeggio = useCallback(
    (voicingIdx: number) => {
      const target = PIANO_CHORDS[voicingIdx] ?? PIANO_CHORDS[0];
      setSelectedChordIdx(voicingIdx);

      // Enable audio seamlessly on explicit arpeggio interaction if currently muted
      if (!audioEngine.isEnabled()) {
        audioEngine.setEnabled(true);
      }

      audioEngine.playChordArpeggio(target.frequencies, (_freq, idx) => {
        setActiveNoteIdx(idx);
        setPulseSignal((prev) => prev + 1);
      });
    },
    []
  );

  const triggerSingleNote = (noteIndex: number) => {
    const freq = chord.frequencies[noteIndex];
    if (!audioEngine.isEnabled()) {
      audioEngine.setEnabled(true);
    }
    audioEngine.playPianoOvertone(freq, 0.85);
    setActiveNoteIdx(noteIndex);
    setPulseSignal((prev) => prev + 1);
  };

  return (
    <section
      id="harmonics"
      aria-label="Beyond Code — Data Meets Classical Piano"
      className="pointer-events-none relative flex scroll-mt-16 items-start px-4 pb-20 pt-20 sm:px-8 lg:px-10"
    >
      <div className="pointer-events-auto mx-auto w-full max-w-7xl border border-[var(--hairline)] bg-[var(--bg-surface)] backdrop-blur-md">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline)] px-6 py-5">
          <div>
            <h2 className="text-[clamp(1.65rem,2.9vw,2.35rem)] font-semibold tracking-[-0.025em] text-[var(--ink-primary)]">
              <ScrambleText text={SITE_COPY.pianoHeading} as="span" />
            </h2>
            <p className="mt-1 font-mono text-[11px] text-[var(--ink-telemetry)]">
              05/06 · Beyond Code · Acoustic Wave Interference Studio
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {PROFILE.trivmuse && (
              <a
                href={PROFILE.trivmuse.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => audioEngine.playClickConfirm()}
                className="inline-flex h-9 items-center gap-1.5 border border-[var(--hairline)] bg-[var(--bg-elevated)] px-3 font-mono text-[11px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              >
                <span>{PROFILE.trivmuse.handle}</span>
                <ArrowUpRight size={12} strokeWidth={1.5} />
              </a>
            )}
            <a
              href={PROFILE.links.piano}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => audioEngine.playClickConfirm()}
              onMouseEnter={() => audioEngine.playHoverTick()}
              className="inline-flex h-9 items-center gap-1.5 border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] px-3.5 font-mono text-[11px] tracking-[0.06em] text-[var(--ink-primary)] hover:border-[var(--ink-primary)]"
            >
              <span>trivmuse Archive</span>
              <ArrowUpRight size={13} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        {/* Interactive GLSL Sine-Interference Harmonic Canvas */}
        <div
          onPointerMove={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            const nx = (event.clientX - rect.left) / Math.max(1, rect.width);
            const ny =
              1 - (event.clientY - rect.top) / Math.max(1, rect.height);
            pointerRef.current.x = Math.min(1, Math.max(0, nx));
            pointerRef.current.y = Math.min(1, Math.max(0, ny));
          }}
          className="relative h-[240px] w-full overflow-hidden border-b border-[var(--hairline)] sm:h-[290px]"
        >
          <HarmonicWavePlane
            tierConfig={tierConfig}
            pointerRef={pointerRef}
            ratios={chord.ratios}
            pulseSignal={pulseSignal}
          />

          <div className="pointer-events-none absolute left-4 top-3 flex items-center gap-2 bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] text-[var(--ink-primary)] backdrop-blur-sm">
            <Volume2 size={12} className="text-[var(--signal-accent)]" />
            <span>
              {chord.notation} · {chord.character.toUpperCase()}
            </span>
          </div>

          <div className="pointer-events-none absolute bottom-3 right-4 bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] text-[var(--ink-telemetry)] backdrop-blur-sm">
            CURSOR_MOD: PHASE × TENSION · SOUND:{soundEnabled ? "ACTIVE" : "AUTO-ARM ON PLAY"}
          </div>
        </div>

        {/* Lower Telemetry & Interactive 4-Note Chord Matrix */}
        <div className="grid gap-6 p-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.1em] text-[var(--signal-accent)]">
              {SITE_COPY.pianoTagline}
            </p>
            <p className="mt-2.5 text-[14px] leading-[1.65] text-[var(--ink-secondary)]">
              {SITE_COPY.pianoDescription}
            </p>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {/* Chord Voicing Selector */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {PIANO_CHORDS.map((item, idx) => {
                  const selected = idx === selectedChordIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => triggerArpeggio(idx)}
                      onMouseEnter={() => audioEngine.playHoverTick()}
                      className={`border px-3 py-1.5 font-mono text-[11px] tracking-[0.08em] transition-colors ${
                        selected
                          ? "border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-canvas)]"
                          : "border-[var(--hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      {item.notation}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => triggerArpeggio(selectedChordIdx)}
                onMouseEnter={() => audioEngine.playHoverTick()}
                className="inline-flex h-9 items-center gap-2 border border-[var(--signal-accent)] px-3.5 font-mono text-[11px] tracking-[0.08em] text-[var(--ink-primary)] transition-colors hover:bg-[var(--signal-accent)] hover:text-white"
              >
                <Play size={12} strokeWidth={1.75} />
                <span>PLAY 4-NOTE ARPEGGIO</span>
              </button>
            </div>

            {/* 4-Note Individual Harmonic Keys */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {chord.notes.map((noteName, idx) => {
                const freq = chord.frequencies[idx];
                const ratio = chord.ratios[idx];
                const isLit = activeNoteIdx === idx;
                return (
                  <button
                    key={`${chord.id}-${noteName}`}
                    type="button"
                    onClick={() => triggerSingleNote(idx)}
                    onMouseEnter={() => audioEngine.playHoverTick()}
                    className={`border p-3 text-left transition-colors ${
                      isLit
                        ? "border-[var(--signal-accent)] bg-[var(--bg-elevated)]"
                        : "border-[var(--hairline)] bg-[var(--bg-elevated)] hover:border-[var(--hairline-strong)]"
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] text-[var(--ink-telemetry)]">
                      <span>VOICE 0{idx + 1}</span>
                      <span>×{ratio.toFixed(3)}</span>
                    </div>
                    <p className="mt-1.5 font-mono text-[17px] font-medium text-[var(--ink-primary)]">
                      {noteName}
                    </p>
                    <p className="tabular-nums font-mono text-[11px] text-[var(--signal-accent)]">
                      {freq.toFixed(2)} Hz
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
