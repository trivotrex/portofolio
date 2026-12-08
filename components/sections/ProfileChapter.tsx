"use client";

import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SITE_COPY } from "@/data/projects";
import { audioEngine } from "@/lib/audio";
import { ScrambleText } from "@/components/hud/ScrambleText";

interface ProfileChapterProps {
  onOpenDossier: () => void;
}

export function ProfileChapter({ onOpenDossier }: ProfileChapterProps) {
  return (
    <section
      id="architecture"
      aria-label="Architecture — Engineering and Data Science Profile"
      className="pointer-events-none relative flex min-h-screen items-center px-6 py-28 sm:px-14 lg:px-20"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="pointer-events-auto max-w-xl border border-[var(--hairline)] bg-[var(--bg-surface)] p-6 backdrop-blur-md sm:p-8">
          <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.12em] text-[var(--ink-telemetry)]">
            <span>02/05 // SYSTEM ARCHITECTURE</span>
            <span className="text-[var(--signal-accent)]">
              {PROFILE.education.scholarship.toUpperCase()}
            </span>
          </div>

          <h2 className="mt-4 text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--ink-primary)]">
            <ScrambleText text={SITE_COPY.architectureHeading} as="span" />
          </h2>

          <p className="mt-4 text-[15px] leading-[1.68] text-[var(--ink-secondary)]">
            {SITE_COPY.architectureThesis}
          </p>

          {/* Architectural Capability Matrix */}
          <div className="mt-6 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
            {PROFILE.capabilities.map((group) => (
              <div key={group.index} className="py-3.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-[11px] tracking-[0.1em] text-[var(--ink-primary)]">
                    {`${group.index} // ${group.title.toUpperCase()}`}
                  </span>
                </div>
                <p className="mt-1.5 font-mono text-[11px] leading-[1.6] text-[var(--ink-telemetry)]">
                  {group.items.slice(0, 5).join(" · ")}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                audioEngine.playClickConfirm();
                onOpenDossier();
              }}
              onMouseEnter={() => audioEngine.playHoverTick()}
              className="inline-flex h-10 items-center gap-2 bg-[var(--ink-primary)] px-4 font-mono text-[11px] tracking-[0.08em] text-[var(--bg-canvas)] transition-opacity hover:opacity-88"
            >
              <Layers size={14} strokeWidth={1.5} />
              <span>
                OPEN DOSSIER ({PROFILE.achievements.length} CREDS · {PROFILE.committees.length} UC)
              </span>
            </button>

            <Link
              href="/resume"
              onClick={() => audioEngine.playClickConfirm()}
              onMouseEnter={() => audioEngine.playHoverTick()}
              className="inline-flex h-10 items-center gap-1.5 border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] px-4 font-mono text-[11px] tracking-[0.08em] text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
            >
              <span>RESUME / CV</span>
              <ArrowUpRight size={13} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
