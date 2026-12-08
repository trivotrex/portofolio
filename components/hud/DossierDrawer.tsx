"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowUpRight, FileText, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { audioEngine } from "@/lib/audio";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import type { ProjectItem } from "@/types/portfolio";

interface DossierDrawerProps {
  open: boolean;
  onClose: () => void;
  archiveProjects: readonly ProjectItem[];
}

type DossierTab = "credentials" | "leadership" | "archive";

export function DossierDrawer({
  open,
  onClose,
  archiveProjects,
}: DossierDrawerProps) {
  const { stop, start } = useSmoothScroll();
  const [tab, setTab] = useState<DossierTab>("credentials");
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;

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
  }, [open, onClose, start, stop]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Academic, leadership, and archive dossier"
      className="fixed inset-0 z-40 flex items-end justify-end sm:items-stretch"
    >
      <div
        onClick={() => {
          audioEngine.playClickConfirm();
          onClose();
        }}
        className="fixed inset-0 bg-black/25 backdrop-blur-[2px]"
      />

      <aside
        ref={panelRef}
        data-lenis-prevent
        className="relative z-10 flex max-h-[88vh] w-full flex-col border-t border-[var(--hairline-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] backdrop-blur-xl sm:max-h-screen sm:max-w-[560px] sm:border-l sm:border-t-0"
      >
        <div className="flex items-center justify-between border-b border-[var(--hairline)] px-6 py-4">
          <div className="font-mono text-[11px] tracking-[0.12em] text-[var(--ink-telemetry)]">
            DOSSIER // {PROFILE.education.institution.toUpperCase()}
          </div>
          <button
            type="button"
            onClick={() => {
              audioEngine.playClickConfirm();
              onClose();
            }}
            onMouseEnter={() => audioEngine.playHoverTick()}
            aria-label="Close dossier"
            className="inline-flex h-9 w-9 items-center justify-center border border-[var(--hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
          >
            <X size={16} strokeWidth={1.5} />
          </button>
        </div>

        {/* Tab Strip */}
        <div className="grid grid-cols-3 border-b border-[var(--hairline)] font-mono text-[11px]">
          {(
            [
              { id: "credentials", label: `CREDENTIALS (${PROFILE.achievements.length})` },
              { id: "leadership", label: `UC COMMITTEES (${PROFILE.committees.length})` },
              { id: "archive", label: `ARCHIVE (${archiveProjects.length})` },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                audioEngine.playClickConfirm();
                setTab(item.id);
              }}
              onMouseEnter={() => audioEngine.playHoverTick()}
              className={`border-r border-[var(--hairline)] py-3 tracking-[0.06em] transition-colors last:border-r-0 ${
                tab === item.id
                  ? "bg-[var(--ink-primary)] text-[var(--bg-canvas)]"
                  : "text-[var(--ink-telemetry)] hover:text-[var(--ink-primary)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-6">
          {tab === "credentials" && (
            <div className="space-y-3">
              {PROFILE.achievements.map((item) => (
                <div
                  key={item.id}
                  className="border border-[var(--hairline)] bg-[var(--bg-elevated)] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.1em] text-[var(--signal-accent)]">
                        {item.issuer.toUpperCase()} · {item.issuedDate}
                      </p>
                      <h3 className="mt-1 text-[15px] font-medium text-[var(--ink-primary)]">
                        {item.title}
                      </h3>
                    </div>
                    {item.verifyUrl && (
                      <a
                        href={item.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 border border-[var(--hairline)] px-2 py-1 font-mono text-[10px] text-[var(--ink-primary)] hover:border-[var(--ink-primary)]"
                      >
                        <span>VERIFY</span>
                        <ArrowUpRight size={11} />
                      </a>
                    )}
                  </div>
                  <p className="mt-2 text-[13px] leading-[1.55] text-[var(--ink-secondary)]">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          )}

          {tab === "leadership" && (
            <div className="space-y-3">
              <div className="border border-[var(--hairline)] bg-[var(--bg-elevated)] p-4">
                <p className="font-mono text-[10px] tracking-[0.1em] text-[var(--signal-accent)]">
                  SCHOLARSHIP // MERIT
                </p>
                <h3 className="mt-1 text-[15px] font-medium text-[var(--ink-primary)]">
                  {PROFILE.education.institution} — {PROFILE.education.scholarship}
                </h3>
                <p className="mt-1.5 text-[13px] leading-[1.55] text-[var(--ink-secondary)]">
                  {PROFILE.education.detail}
                </p>
              </div>

              {PROFILE.committees.map((committee) => (
                <div
                  key={committee.id}
                  className="border border-[var(--hairline)] bg-[var(--bg-elevated)] p-4"
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.1em] text-[var(--ink-telemetry)]">
                    <span className="text-[var(--signal-accent)]">
                      {`${committee.shortCode} // ${committee.role.toUpperCase()}`}
                    </span>
                    <span>{committee.period}</span>
                  </div>
                  <h3 className="mt-1 text-[15px] font-medium text-[var(--ink-primary)]">
                    {committee.fullName}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.55] text-[var(--ink-secondary)]">
                    {committee.summary}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {committee.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="border border-[var(--hairline)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink-telemetry)]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "archive" && (
            <div className="space-y-3">
              {archiveProjects.map((project) => (
                <div
                  key={project.slug}
                  className="border border-[var(--hairline)] bg-[var(--bg-elevated)] p-4"
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.1em] text-[var(--ink-telemetry)]">
                    <span>
                      {`${project.index} // ${project.category.toUpperCase()}`}
                    </span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="mt-1 text-[16px] font-medium text-[var(--ink-primary)]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-[1.55] text-[var(--ink-secondary)]">
                    {project.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <Link
                      href={`/projects/${project.slug}`}
                      onClick={() => {
                        audioEngine.playClickConfirm();
                        onClose();
                      }}
                      className="inline-flex items-center gap-1 border border-[var(--hairline-strong)] px-2.5 py-1 font-mono text-[10px] text-[var(--ink-primary)] hover:border-[var(--ink-primary)]"
                    >
                      <span>CASE STUDY</span>
                      <ArrowUpRight size={11} />
                    </Link>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--signal-accent)] hover:underline"
                      >
                        <span>{project.domainLabel}</span>
                        <ArrowUpRight size={11} />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--hairline)] px-6 py-4">
          <span className="font-mono text-[10px] tracking-[0.1em] text-[var(--ink-telemetry)]">
            {PROFILE.location.toUpperCase()}
          </span>
          <Link
            href="/resume"
            onClick={() => {
              audioEngine.playClickConfirm();
              onClose();
            }}
            className="inline-flex h-9 items-center gap-2 bg-[var(--ink-primary)] px-4 font-mono text-[11px] tracking-[0.08em] text-[var(--bg-canvas)] hover:opacity-88"
          >
            <FileText size={13} />
            <span>PRINTABLE CV</span>
          </Link>
        </div>
      </aside>
    </div>
  );
}
