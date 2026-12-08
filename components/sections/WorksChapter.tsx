"use client";

import { ArrowUpRight, Crosshair } from "lucide-react";
import { SITE_COPY } from "@/data/projects";
import { audioEngine } from "@/lib/audio";
import { scrollTelemetry } from "@/lib/scroll";
import { ScrambleText } from "@/components/hud/ScrambleText";
import type { ProjectItem } from "@/types/portfolio";

interface WorksChapterProps {
  projects: readonly ProjectItem[];
  onInspectArtifact: (slug: string) => void;
}

export function WorksChapter({
  projects,
  onInspectArtifact,
}: WorksChapterProps) {
  return (
    <section
      id="artifacts"
      aria-label="Selected 3D Artifacts"
      className="pointer-events-none relative px-6 pt-32 pb-28 sm:px-14 lg:px-20"
    >
      <div className="mx-auto max-w-6xl">
        {/* Chapter Intro Header */}
        <div className="pointer-events-auto mb-16 max-w-lg border border-[var(--hairline)] bg-[var(--bg-surface)] p-5 backdrop-blur-md">
          <p className="font-mono text-[11px] tracking-[0.12em] text-[var(--ink-telemetry)]">
            03/05 // SPATIAL ARTIFACTS
          </p>
          <h2 className="mt-2 text-[clamp(1.65rem,2.8vw,2.2rem)] font-semibold tracking-[-0.025em] text-[var(--ink-primary)]">
            <ScrambleText text={SITE_COPY.worksHeading} as="span" />
          </h2>
          <p className="mt-2 text-[14px] leading-[1.6] text-[var(--ink-secondary)]">
            {SITE_COPY.worksSubhead}
          </p>
        </div>

        {/* 3 Spatially Paced Stations Opposite Each 3D Artifact */}
        <div className="space-y-[34vh] pb-[14vh]">
          {projects.map((project) => {
            const alignRight = project.artifact?.stationAlign === "right";
            return (
              <div
                key={project.slug}
                className={`flex min-h-[42vh] items-center ${
                  alignRight ? "justify-end" : "justify-start"
                }`}
              >
                <article
                  onMouseEnter={() => {
                    scrollTelemetry.hoveredSlug = project.slug;
                    audioEngine.playHoverTick();
                  }}
                  onMouseLeave={() => {
                    if (scrollTelemetry.hoveredSlug === project.slug) {
                      scrollTelemetry.hoveredSlug = null;
                    }
                  }}
                  className="pointer-events-auto w-full max-w-[460px] border border-[var(--hairline)] bg-[var(--bg-surface)] p-6 backdrop-blur-md transition-colors duration-150 hover:border-[var(--hairline-strong)]"
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] tracking-[0.12em] text-[var(--ink-telemetry)]">
                    <span>
                      {`${project.index} // ${project.category.toUpperCase()}`}
                    </span>
                    <span className="text-[var(--signal-accent)]">
                      {project.artifact?.telemetryCode ?? project.status}
                    </span>
                  </div>

                  <h3 className="mt-3 text-[26px] font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--ink-primary)]">
                    <ScrambleText text={project.title} as="span" />
                  </h3>
                  <p className="mt-1 font-mono text-[12px] text-[var(--ink-telemetry)]">
                    {project.subtitle}
                  </p>

                  <p className="mt-3.5 text-[14px] leading-[1.62] text-[var(--ink-secondary)]">
                    {project.summary}
                  </p>

                  {project.artifact && (
                    <dl className="mt-4 grid grid-cols-3 border border-[var(--hairline)] bg-[var(--bg-elevated)]">
                      {project.artifact.metrics.map((m, idx) => (
                        <div
                          key={m.label}
                          className={`p-2.5 ${
                            idx < project.artifact!.metrics.length - 1
                              ? "border-r border-[var(--hairline)]"
                              : ""
                          }`}
                        >
                          <dt className="font-mono text-[9px] tracking-[0.1em] text-[var(--ink-telemetry)]">
                            {m.label.toUpperCase()}
                          </dt>
                          <dd className="mt-0.5 font-mono text-[11px] font-medium text-[var(--ink-primary)]">
                            {m.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <li
                        key={tech}
                        className="border border-[var(--hairline)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[var(--hairline)] pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        audioEngine.playClickConfirm();
                        onInspectArtifact(project.slug);
                      }}
                      onMouseEnter={() => audioEngine.playHoverTick()}
                      className="inline-flex h-9 items-center gap-2 bg-[var(--ink-primary)] px-3.5 font-mono text-[11px] tracking-[0.08em] text-[var(--bg-canvas)] transition-opacity hover:opacity-88"
                    >
                      <Crosshair size={13} strokeWidth={1.5} />
                      <span>FOCUS &amp; INSPECT</span>
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => audioEngine.playClickConfirm()}
                        onMouseEnter={() => audioEngine.playHoverTick()}
                        className="inline-flex h-9 items-center gap-1.5 border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] px-3.5 font-mono text-[11px] tracking-[0.06em] text-[var(--ink-primary)] hover:border-[var(--ink-primary)]"
                      >
                        <span>{project.domainLabel}</span>
                        <ArrowUpRight size={13} strokeWidth={1.5} />
                      </a>
                    )}
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
