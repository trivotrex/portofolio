"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { audioEngine } from "@/lib/audio";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { ScrambleText } from "@/components/hud/ScrambleText";
import type { ProjectItem } from "@/types/portfolio";

interface ArchitecturalDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ArchitecturalDrawer({
  project,
  onClose,
}: ArchitecturalDrawerProps) {
  const { stop, start } = useSmoothScroll();
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!project) return;

    stop();
    document.body.style.overflow = "hidden";

    const panel = panelRef.current;
    if (panel && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(
        panel,
        { x: 36, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.42, ease: "expo.out", clearProps: "transform" }
      );
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        audioEngine.playClickConfirm();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      if (panel) gsap.killTweensOf(panel);
      document.body.style.overflow = "";
      start();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose, start, stop]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="architectural-drawer-title"
      className="fixed inset-0 z-40 flex items-end justify-end sm:items-stretch"
    >
      {/* Subtle frosted backdrop */}
      <div
        onClick={() => {
          audioEngine.playClickConfirm();
          onClose();
        }}
        className="fixed inset-0 bg-black/25 backdrop-blur-[2px] transition-opacity"
      />

      {/* Drawer Sheet */}
      <aside
        ref={panelRef}
        data-lenis-prevent
        className="relative z-10 flex max-h-[88vh] w-full flex-col border-t border-[var(--hairline-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] backdrop-blur-xl sm:max-h-screen sm:max-w-[540px] sm:border-l sm:border-t-0"
      >
        {/* Header Rail */}
        <div className="flex items-center justify-between border-b border-[var(--hairline)] px-6 py-4">
          <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.12em] text-[var(--ink-telemetry)]">
            <span className="text-[var(--signal-accent)]">{project.index}</span>
            <span>{"//"}</span>
            <span>{project.artifact?.telemetryCode ?? project.category}</span>
          </div>

          <button
            type="button"
            onClick={() => {
              audioEngine.playClickConfirm();
              onClose();
            }}
            onMouseEnter={() => audioEngine.playHoverTick()}
            aria-label="Close artifact dossier"
            className="inline-flex h-9 w-9 items-center justify-center border border-[var(--hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--hairline-strong)] hover:text-[var(--ink-primary)]"
          >
            <X size={16} strokeWidth={1.5} />
          </button>
        </div>

        {/* Scrollable Technical Body */}
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          <div>
            <ScrambleText
              as="h2"
              text={project.title}
              triggerOnView={false}
              triggerOnHover
              className="text-[28px] font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--ink-primary)]"
            />
            <p className="mt-1.5 text-[15px] text-[var(--ink-secondary)]">
              {project.subtitle}
            </p>
          </div>

          {/* Live Website Preview Thumbnail when available */}
          {project.previewType === "image" && project.previewImage && (
            <div className="overflow-hidden border border-[var(--hairline)] bg-[var(--bg-elevated)]">
              <div className="flex h-7 items-center justify-between border-b border-[var(--hairline)] px-3 font-mono text-[10px] text-[var(--ink-telemetry)]">
                <span>{project.domainLabel}</span>
                <span>{project.status}</span>
              </div>
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={project.previewImage.src}
                  alt={project.previewImage.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 490px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          )}

          {/* Metrics Telemetry Strip */}
          {project.artifact && (
            <dl className="grid grid-cols-3 border border-[var(--hairline)] bg-[var(--bg-elevated)]">
              {project.artifact.metrics.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`p-3 ${
                    idx < project.artifact!.metrics.length - 1
                      ? "border-r border-[var(--hairline)]"
                      : ""
                  }`}
                >
                  <dt className="font-mono text-[10px] tracking-[0.1em] text-[var(--ink-telemetry)]">
                    {metric.label.toUpperCase()}
                  </dt>
                  <dd className="mt-1 font-mono text-[12px] font-medium text-[var(--ink-primary)]">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {/* Metadata Table */}
          <dl className="grid grid-cols-2 gap-3 border-y border-[var(--hairline)] py-4">
            <div>
              <dt className="font-mono text-[10px] tracking-[0.1em] text-[var(--ink-telemetry)]">
                ROLE
              </dt>
              <dd className="mt-1 text-[13px] font-medium text-[var(--ink-primary)]">
                {project.role}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] tracking-[0.1em] text-[var(--ink-telemetry)]">
                ENDPOINT / STATUS
              </dt>
              <dd className="mt-1 font-mono text-[12px] text-[var(--ink-secondary)]">
                {project.domainLabel} · {project.status}
              </dd>
            </div>
          </dl>

          <section>
            <h3 className="font-mono text-[11px] tracking-[0.12em] text-[var(--ink-telemetry)]">
              01 // PROBLEM STATEMENT
            </h3>
            <p className="mt-2 text-[14px] leading-[1.65] text-[var(--ink-secondary)]">
              {project.problem}
            </p>
          </section>

          <section>
            <h3 className="font-mono text-[11px] tracking-[0.12em] text-[var(--ink-telemetry)]">
              02 // SYSTEM ARCHITECTURE
            </h3>
            <p className="mt-2 text-[14px] leading-[1.65] text-[var(--ink-secondary)]">
              {project.architecture}
            </p>
          </section>

          <section>
            <h3 className="font-mono text-[11px] tracking-[0.12em] text-[var(--ink-telemetry)]">
              03 // ENGINEERING HIGHLIGHTS
            </h3>
            <ul className="mt-2.5 space-y-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[13.5px] leading-[1.55] text-[var(--ink-secondary)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--signal-accent)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="font-mono text-[11px] tracking-[0.12em] text-[var(--ink-telemetry)]">
              04 // STACK
            </h3>
            <ul className="mt-2.5 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="border border-[var(--hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-primary)]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </section>

          <div className="border border-[var(--hairline)] bg-[var(--bg-elevated)] p-4">
            <p className="font-mono text-[10px] tracking-[0.12em] text-[var(--ink-telemetry)]">
              IMPACT NOTE
            </p>
            <p className="mt-1.5 text-[13px] leading-[1.6] text-[var(--ink-primary)]">
              {project.impactNote}
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hairline)] px-6 py-4">
          <Link
            href={`/projects/${project.slug}`}
            onClick={() => {
              audioEngine.playClickConfirm();
              onClose();
            }}
            onMouseEnter={() => audioEngine.playHoverTick()}
            className="inline-flex h-10 items-center gap-2 border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] px-4 font-mono text-[11px] tracking-[0.08em] text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
          >
            <span>FULL CASE STUDY</span>
            <ExternalLink size={13} strokeWidth={1.5} />
          </Link>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => audioEngine.playClickConfirm()}
              onMouseEnter={() => audioEngine.playHoverTick()}
              className="inline-flex h-10 items-center gap-2 bg-[var(--ink-primary)] px-4 font-mono text-[11px] tracking-[0.08em] text-[var(--bg-canvas)] transition-opacity hover:opacity-88"
            >
              <span>VISIT {project.domainLabel.toUpperCase()}</span>
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </a>
          )}
        </div>
      </aside>
    </div>
  );
}
