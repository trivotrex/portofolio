"use client";

import { useEffect, useState } from "react";
import { CHAPTERS, SITE_COPY } from "@/data/projects";
import { audioEngine } from "@/lib/audio";
import { scrollTelemetry, subscribeChapter } from "@/lib/scroll";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import {
  ChapterIndexReadout,
  CursorCoordsReadout,
  ScrollProgressReadout,
} from "@/components/hud/TelemetryReadout";
import type { DeviceTier } from "@/types/portfolio";

interface HudFrameProps {
  tier: DeviceTier;
  onResetFocus: () => void;
}

export function HudFrame({ tier, onResetFocus }: HudFrameProps) {
  const { theme, toggleTheme } = useTheme();
  const { scrollTo } = useSmoothScroll();
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);

  useEffect(() => {
    setSoundEnabled(audioEngine.isEnabled());
    const unsubAudio = audioEngine.subscribe(setSoundEnabled);
    setActiveChapter(scrollTelemetry.chapterIndex);
    const unsubChapter = subscribeChapter(setActiveChapter);
    return () => {
      unsubAudio();
      unsubChapter();
    };
  }, []);

  const handleJump = (chapterId: string) => {
    onResetFocus();
    audioEngine.playClickConfirm();
    if (chapterId === "origin") {
      scrollTo(0);
      return;
    }
    scrollTo(`#${chapterId}`, { offset: -16 });
  };

  return (
    <>
      {/* Subtle 1px full-viewport architectural perimeter hairline & corner registration marks */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-3 z-20 border border-[var(--hairline)] sm:inset-5"
      >
        <span className="absolute -left-[5px] -top-[8px] font-mono text-[11px] leading-none text-[var(--ink-telemetry)]">
          +
        </span>
        <span className="absolute -right-[5px] -top-[8px] font-mono text-[11px] leading-none text-[var(--ink-telemetry)]">
          +
        </span>
        <span className="absolute -bottom-[7px] -left-[5px] font-mono text-[11px] leading-none text-[var(--ink-telemetry)]">
          +
        </span>
        <span className="absolute -bottom-[7px] -right-[5px] font-mono text-[11px] leading-none text-[var(--ink-telemetry)]">
          +
        </span>
      </div>

      <header
        aria-label="Spatial telemetry HUD"
        className="pointer-events-none fixed inset-0 z-30 flex flex-col justify-between p-4 sm:p-7"
      >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Top-left Brand Mark */}
        <button
          type="button"
          onClick={() => handleJump("origin")}
          onMouseEnter={() => audioEngine.playHoverTick()}
          className="pointer-events-auto inline-flex items-center gap-2.5 border border-[var(--hairline)] bg-[var(--bg-surface)] px-3 py-1.5 backdrop-blur-md transition-colors duration-150 hover:border-[var(--hairline-strong)]"
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 bg-[var(--signal-accent)]"
          />
          <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--ink-primary)]">
            {SITE_COPY.brandMark}
          </span>
        </button>

        {/* Top-right Status Telemetry & Toggles */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 border border-[var(--hairline)] bg-[var(--bg-surface)] px-2.5 py-1 backdrop-blur-md">
          <div className="flex items-center gap-2 border-r border-[var(--hairline)] pr-2.5">
            <ScrollProgressReadout />
            <span className="text-[var(--hairline-strong)]">/</span>
            <ChapterIndexReadout />
          </div>

          <button
            type="button"
            onClick={() => audioEngine.toggle()}
            onMouseEnter={() => audioEngine.playHoverTick()}
            aria-pressed={soundEnabled}
            className="px-2 py-1 font-mono text-[11px] tracking-[0.08em] text-[var(--ink-primary)] transition-colors hover:text-[var(--signal-accent)]"
          >
            [SOUND: {soundEnabled ? "ON" : "OFF"}]
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            onMouseEnter={() => audioEngine.playHoverTick()}
            aria-label={`Switch to ${theme === "light" ? "Obsidian dark" : "Frost mist"} theme`}
            className="border-l border-[var(--hairline)] pl-2.5 pr-1 py-1 font-mono text-[11px] tracking-[0.08em] text-[var(--ink-telemetry)] transition-colors hover:text-[var(--ink-primary)]"
          >
            [{theme === "light" ? "FROST" : "OBSIDIAN"}]
          </button>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex items-end justify-between gap-4">
        {/* Bottom-left Coordinate Readout */}
        <div className="flex items-center gap-3 border border-[var(--hairline)] bg-[var(--bg-surface)] px-2.5 py-1 backdrop-blur-md">
          <CursorCoordsReadout />
          <span className="hidden border-l border-[var(--hairline)] pl-2.5 font-mono text-[10px] tracking-[0.1em] text-[var(--ink-telemetry)] sm:inline">
            TIER:{tier.toUpperCase()}
          </span>
        </div>

        {/* Bottom-right Chapter Waypoint Rail */}
        <nav
          aria-label="Chapter waypoints"
          className="pointer-events-auto flex items-center gap-1 border border-[var(--hairline)] bg-[var(--bg-surface)] p-1 backdrop-blur-md"
        >
          {CHAPTERS.map((chapter) => {
            const isCurrent = chapter.index === activeChapter;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => handleJump(chapter.id)}
                onMouseEnter={() => audioEngine.playHoverTick()}
                aria-current={isCurrent ? "step" : undefined}
                title={`${chapter.indexLabel} ${chapter.title}`}
                className={`px-2 py-1 font-mono text-[10px] tracking-[0.1em] transition-colors duration-150 ${
                  isCurrent
                    ? "bg-[var(--ink-primary)] text-[var(--bg-canvas)]"
                    : "text-[var(--ink-telemetry)] hover:text-[var(--ink-primary)]"
                }`}
              >
                0{chapter.index + 1}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
    </>
  );
}
