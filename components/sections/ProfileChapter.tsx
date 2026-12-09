"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SITE_COPY } from "@/data/projects";
import { audioEngine } from "@/lib/audio";
import { ScrambleText } from "@/components/hud/ScrambleText";

interface ProfileChapterProps {
  onOpenDossier: () => void;
}

const PIPELINE_TIERS = [
  {
    step: "01",
    layer: "Data & Relational Schema",
    tools: "PostgreSQL · Supabase · Python · SQL CTEs",
  },
  {
    step: "02",
    layer: "Application Runtime",
    tools: "Next.js 16 App Router · TypeScript · Auth & API",
  },
  {
    step: "03",
    layer: "Spatial Client & Audio",
    tools: "Three.js · GLSL Shaders · Tailwind · Web Audio",
  },
] as const;

export function ProfileChapter({ onOpenDossier }: ProfileChapterProps) {
  return (
    <section
      id="architecture"
      aria-label="Engineering and Data Science Architecture"
      className="pointer-events-none relative scroll-mt-16 px-4 py-20 sm:px-8 lg:px-10"
    >
      <div className="pointer-events-auto mx-auto grid w-full max-w-7xl gap-6 lg:grid-cols-12">
        {/* Left 5-Col Scholarship & Engineering Thesis */}
        <div className="flex flex-col justify-between border border-[var(--hairline)] bg-[var(--bg-surface)] p-6 backdrop-blur-md sm:p-8 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--ink-telemetry)]">
              <span>{PROFILE.education.institution}</span>
              <span className="tabular-nums text-[var(--signal-accent)]">
                03/06 · {PROFILE.education.scholarship}
              </span>
            </div>

            <h2 className="mt-4 text-[clamp(1.75rem,3vw,2.45rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[var(--ink-primary)]">
              <ScrambleText text={SITE_COPY.architectureHeading} as="span" />
            </h2>

            <div className="mt-4 border border-[var(--hairline)] bg-[var(--bg-elevated)] p-4">
              <p className="font-mono text-[11px] font-medium text-[var(--ink-primary)]">
                {PROFILE.education.program}
              </p>
              <p className="mt-1 text-[13px] leading-[1.55] text-[var(--ink-secondary)]">
                {PROFILE.education.detail}
              </p>
            </div>

            <div className="mt-4 space-y-3 text-[14px] leading-[1.65] text-[var(--ink-secondary)]">
              {PROFILE.aboutParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 28)}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--hairline)] pt-5">
            <button
              type="button"
              onClick={() => {
                audioEngine.playClickConfirm();
                onOpenDossier();
              }}
              onMouseEnter={() => audioEngine.playHoverTick()}
              className="inline-flex h-10 items-center gap-2 bg-[var(--ink-primary)] px-4 font-mono text-[11px] text-[var(--bg-canvas)] transition-opacity hover:opacity-88"
            >
              <Layers size={14} strokeWidth={1.5} />
              <span>Open Full Dossier</span>
            </button>

            <Link
              href="/resume"
              onClick={() => audioEngine.playClickConfirm()}
              onMouseEnter={() => audioEngine.playHoverTick()}
              className="inline-flex h-10 items-center gap-1.5 border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] px-4 font-mono text-[11px] text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
            >
              <span>Printable CV</span>
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </Link>
          </div>
        </div>

        {/* Right 7-Col Capabilities Matrix + Full-Stack System Pipeline */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-3">
            {PROFILE.capabilities.map((group) => (
              <div
                key={group.index}
                className="flex flex-col justify-between border border-[var(--hairline)] bg-[var(--bg-surface)] p-5 backdrop-blur-md"
              >
                <div>
                  <span className="font-mono text-[11px] tabular-nums text-[var(--signal-accent)]">
                    {group.index}
                  </span>
                  <h3 className="mt-2 text-[17px] font-semibold leading-[1.2] tracking-[-0.015em] text-[var(--ink-primary)]">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.55] text-[var(--ink-secondary)]">
                    {group.description}
                  </p>
                </div>

                <ul className="mt-4 space-y-1.5 border-t border-[var(--hairline)] pt-3.5 font-mono text-[11px] text-[var(--ink-primary)]">
                  {group.items.map((item) => (
                    <li key={item} className="leading-[1.4]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border border-[var(--hairline)] bg-[var(--bg-surface)] p-6 backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-[var(--hairline)] pb-3 font-mono text-[11px] text-[var(--ink-telemetry)]">
              <span>End-to-End Execution Pipeline</span>
              <span>Schema → Server → 60fps Viewport</span>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {PIPELINE_TIERS.map((tier, idx) => (
                <div
                  key={tier.step}
                  className="relative border border-[var(--hairline)] bg-[var(--bg-elevated)] p-4"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] text-[var(--signal-accent)]">
                    <span>STAGE {tier.step}</span>
                    {idx < PIPELINE_TIERS.length - 1 && (
                      <ArrowRight
                        size={13}
                        strokeWidth={1.5}
                        className="hidden text-[var(--ink-telemetry)] sm:block"
                      />
                    )}
                  </div>
                  <p className="mt-1.5 text-[14px] font-semibold text-[var(--ink-primary)]">
                    {tier.layer}
                  </p>
                  <p className="mt-1 font-mono text-[11px] leading-[1.5] text-[var(--ink-secondary)]">
                    {tier.tools}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
