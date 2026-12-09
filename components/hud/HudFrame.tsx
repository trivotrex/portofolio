"use client";

import { CHAPTERS, SITE_COPY } from "@/data/projects";
import { audioEngine } from "@/lib/audio";
import { useAudioEnabled, useChapterIndex } from "@/lib/hooks";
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

const TOP_NAV_LABELS: Record<string, string> = {
  works: "Works",
  architecture: "Architecture",
  credentials: "Credentials",
  harmonics: "Piano",
  transmission: "Contact",
};

export function HudFrame({ tier, onResetFocus }: HudFrameProps) {
  const { theme, toggleTheme } = useTheme();
  const { scrollTo } = useSmoothScroll();
  const soundEnabled = useAudioEnabled();
  const activeChapter = useChapterIndex();

  const handleJump = (chapterId: string) => {
    onResetFocus();
    audioEngine.playClickConfirm();
    if (chapterId === "origin") {
      scrollTo(0);
      return;
    }
    scrollTo(`#${chapterId}`, { offset: -64 });
  };

  return (
    <>
      {/* Full-width 48px Architectural Top HUD Bar — prevents floating collisions over content */}
      <header
        aria-label="Spatial telemetry navigation"
        className="fixed inset-x-0 top-0 z-30 h-12 border-b border-[var(--hairline)] bg-[var(--bg-surface)] backdrop-blur-xl"
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => handleJump("origin")}
            onMouseEnter={() => audioEngine.playHoverTick()}
            className="inline-flex min-w-0 items-center gap-2.5 text-left transition-colors duration-150 hover:text-[var(--signal-accent)]"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 bg-[var(--signal-accent)]"
            />
            <span className="truncate font-mono text-[11px] font-medium tracking-[0.1em] text-[var(--ink-primary)]">
              {SITE_COPY.brandMark}
            </span>
          </button>

          <nav
            aria-label="Primary sections"
            className="hidden items-center gap-1 lg:flex"
          >
            {CHAPTERS.slice(1).map((chapter) => {
              const isCurrent = chapter.index === activeChapter;
              const label = TOP_NAV_LABELS[chapter.id] ?? chapter.title;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => handleJump(chapter.id)}
                  onMouseEnter={() => audioEngine.playHoverTick()}
                  aria-current={isCurrent ? "location" : undefined}
                  className={`px-3 py-1.5 font-mono text-[11px] tracking-[0.06em] transition-colors duration-75 ${
                    isCurrent
                      ? "bg-[var(--ink-primary)] text-[var(--bg-canvas)]"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5">
            <div className="hidden items-center gap-2 border-r border-[var(--hairline)] pr-2.5 sm:flex">
              <ScrollProgressReadout />
              <span className="text-[var(--hairline-strong)]">/</span>
              <ChapterIndexReadout />
            </div>

            <button
              type="button"
              onClick={() => audioEngine.toggle()}
              onMouseEnter={() => audioEngine.playHoverTick()}
              aria-pressed={soundEnabled}
              className="px-2 py-1 font-mono text-[10px] tracking-[0.06em] text-[var(--ink-primary)] transition-colors hover:text-[var(--signal-accent)] sm:text-[11px]"
            >
              [SOUND: {soundEnabled ? "ON" : "OFF"}]
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              onMouseEnter={() => audioEngine.playHoverTick()}
              aria-label={`Switch to ${theme === "light" ? "Obsidian dark" : "Frost mist"} theme`}
              className="border-l border-[var(--hairline)] py-1 pl-2.5 pr-0.5 font-mono text-[10px] tracking-[0.06em] text-[var(--ink-telemetry)] transition-colors hover:text-[var(--ink-primary)] sm:text-[11px]"
            >
              [{theme === "light" ? "FROST" : "OBSIDIAN"}]
            </button>
          </div>
        </div>
      </header>

      {/* Architectural lower perimeter hairline frame (starts cleanly beneath 48px top bar) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-3 bottom-3 top-14 z-20 border-x border-b border-[var(--hairline)] sm:inset-x-4 sm:bottom-4"
      >
        <span className="absolute -bottom-[7px] -left-[5px] font-mono text-[11px] leading-none text-[var(--ink-telemetry)]">
          +
        </span>
        <span className="absolute -bottom-[7px] -right-[5px] font-mono text-[11px] leading-none text-[var(--ink-telemetry)]">
          +
        </span>
      </div>

      {/* Bottom Spatial Coordinate Telemetry & 01-06 Waypoints */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex items-end justify-between px-4 pb-3 sm:px-6 sm:pb-4">
        <div className="hidden items-center gap-3 border border-[var(--hairline)] bg-[var(--bg-surface)] px-2.5 py-1 backdrop-blur-md sm:flex">
          <CursorCoordsReadout />
          <span className="border-l border-[var(--hairline)] pl-2.5 font-mono text-[10px] tracking-[0.08em] text-[var(--ink-telemetry)]">
            TIER:{tier.toUpperCase()}
          </span>
        </div>

        <nav
          aria-label="Chapter waypoints"
          className="pointer-events-auto ml-auto flex items-center gap-1 border border-[var(--hairline)] bg-[var(--bg-surface)] p-1 backdrop-blur-md"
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
                className={`px-2 py-1 font-mono text-[10px] tabular-nums tracking-[0.06em] transition-colors duration-75 ${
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
    </>
  );
}
