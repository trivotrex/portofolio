"use client";

import { ArrowDownRight } from "lucide-react";
import { SITE_COPY } from "@/data/projects";
import { PROFILE } from "@/data/profile";
import { audioEngine } from "@/lib/audio";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { ScrambleText } from "@/components/hud/ScrambleText";

export function HeroChapter() {
  const { scrollTo } = useSmoothScroll();

  return (
    <section
      id="origin"
      aria-label="Origin — Introduction"
      className="pointer-events-none relative flex min-h-screen flex-col justify-end px-6 pb-24 pt-28 sm:px-14 sm:pb-24 lg:px-20"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col justify-between gap-8 lg:flex-row lg:items-end">
        {/* Lower-left spatial lockup leaving the central 3D polyhedron unobstructed */}
        <div className="pointer-events-auto max-w-md border border-[var(--hairline)] bg-[var(--bg-surface)] p-5 backdrop-blur-md sm:p-6">
          <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--ink-telemetry)]">
            01/05 // {PROFILE.location.toUpperCase()}
          </p>

          <h1 className="mt-3 text-[clamp(2.25rem,4.6vw,3.85rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-[var(--ink-primary)]">
            <ScrambleText text={SITE_COPY.heroTitle} as="span" />
          </h1>

          <p className="mt-2 font-mono text-[12px] tracking-[0.06em] text-[var(--signal-accent)]">
            {SITE_COPY.heroRole}
          </p>

          <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.6] text-[var(--ink-secondary)]">
            {SITE_COPY.heroStatement}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                audioEngine.playClickConfirm();
                scrollTo("#artifacts", { offset: -16 });
              }}
              onMouseEnter={() => audioEngine.playHoverTick()}
              className="inline-flex h-10 items-center gap-2 bg-[var(--ink-primary)] px-4 font-mono text-[11px] tracking-[0.1em] text-[var(--bg-canvas)] transition-opacity hover:opacity-88"
            >
              <span>{SITE_COPY.heroCta.toUpperCase()}</span>
              <ArrowDownRight size={14} strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => {
                audioEngine.playClickConfirm();
                scrollTo("#architecture", { offset: -16 });
              }}
              onMouseEnter={() => audioEngine.playHoverTick()}
              className="inline-flex h-10 items-center border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] px-4 font-mono text-[11px] tracking-[0.1em] text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
            >
              SYSTEM PROFILE
            </button>
          </div>
        </div>

        {/* Lower-right spatial scroll telemetry hint */}
        <div className="pointer-events-auto hidden items-center gap-3 border border-[var(--hairline)] bg-[var(--bg-surface)] px-3.5 py-2 backdrop-blur-md lg:inline-flex">
          <span className="h-2 w-2 bg-[var(--signal-accent)]" aria-hidden="true" />
          <span className="font-mono text-[10px] tracking-[0.14em] text-[var(--ink-telemetry)]">
            SCROLL TO TRAVERSE SPLINE
          </span>
        </div>
      </div>
    </section>
  );
}
