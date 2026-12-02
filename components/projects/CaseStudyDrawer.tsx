"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { ProjectItem } from "@/types/portfolio";
import { WaygoAtlasPreview } from "@/components/projects/WaygoAtlasPreview";
import { PianoMediaPreview } from "@/components/projects/PianoMediaPreview";

interface CaseStudyDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  const [galleryIndex, setGalleryIndex] = useState(0);

  useEffect(() => {
    setGalleryIndex(0);
  }, [project?.slug]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  const activeImage =
    project?.gallery && project.gallery.length > 0
      ? project.gallery[galleryIndex] ?? project.gallery[0]
      : project?.previewImage;

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-end sm:items-stretch"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
          />

          {/* Panel */}
          <motion.aside
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ duration: 0.26, ease: EASE }}
            className="relative z-10 flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] shadow-[var(--shadow-floating)] sm:max-h-screen sm:max-w-[680px] sm:rounded-none sm:border-y-0 sm:border-r-0"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-deep)] px-5 py-4 sm:px-6">
              <div className="flex items-center gap-2 font-mono text-[12px] text-[var(--text-muted)]">
                <span className="tabular-nums text-[var(--accent)]">
                  {project.index}
                </span>
                <span>/</span>
                <span>{project.category}</span>
                <span>·</span>
                <span>{project.year}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-6">
              <h2
                id="case-study-drawer-title"
                className="text-[26px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[30px]"
              >
                {project.title}
              </h2>
              <p className="mt-1.5 text-[15px] text-[var(--text-secondary)]">
                {project.subtitle}
              </p>

              {/* Metadata strip */}
              <dl className="mt-5 grid grid-cols-2 gap-3 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-deep)] p-4 sm:grid-cols-3">
                <div>
                  <dt className="font-mono text-[11px] text-[var(--text-muted)]">
                    Role
                  </dt>
                  <dd className="mt-0.5 text-[13px] font-medium text-[var(--text-primary)]">
                    {project.role}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] text-[var(--text-muted)]">
                    Status
                  </dt>
                  <dd className="mt-0.5 text-[13px] font-medium text-[var(--text-primary)]">
                    {project.status}
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="font-mono text-[11px] text-[var(--text-muted)]">
                    Domain
                  </dt>
                  <dd className="mt-0.5 font-mono text-[12px] text-[var(--text-secondary)]">
                    {project.domainLabel}
                  </dd>
                </div>
              </dl>

              {/* Preview media / interactive surface */}
              <div className="mt-5 overflow-hidden rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-deep)]">
                <div className="relative aspect-[16/10] w-full">
                  {project.previewType === "waygo-atlas" ? (
                    <WaygoAtlasPreview />
                  ) : project.previewType === "piano-media" ? (
                    <PianoMediaPreview />
                  ) : activeImage ? (
                    <Image
                      src={activeImage.src}
                      alt={activeImage.alt}
                      fill
                      sizes="(max-width: 680px) 100vw, 630px"
                      className="object-contain bg-[var(--bg-deep)]"
                    />
                  ) : null}
                </div>

                {activeImage?.caption && (
                  <p className="border-t border-[var(--border-hairline)] px-4 py-2.5 text-[12px] text-[var(--text-muted)]">
                    {activeImage.caption}
                  </p>
                )}

                {project.gallery && project.gallery.length > 1 && (
                  <div className="flex flex-wrap gap-1.5 border-t border-[var(--border-hairline)] bg-[var(--bg-card)] p-2.5">
                    {project.gallery.map((item, idx) => (
                      <button
                        key={item.src}
                        type="button"
                        onClick={() => setGalleryIndex(idx)}
                        className={`rounded-[6px] px-2.5 py-1.5 font-mono text-[11px] tabular-nums transition-colors duration-150 ${
                          idx === galleryIndex
                            ? "bg-[var(--text-primary)] text-[var(--bg-page)]"
                            : "bg-[var(--bg-raised)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        {`Screen 0${idx + 1}`}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Narrative sections */}
              <div className="mt-6 space-y-5">
                <section>
                  <h3 className="font-mono text-[12px] text-[var(--text-muted)]">
                    Problem
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.65] text-[var(--text-secondary)]">
                    {project.problem}
                  </p>
                </section>

                <section>
                  <h3 className="font-mono text-[12px] text-[var(--text-muted)]">
                    Architecture &amp; execution
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.65] text-[var(--text-secondary)]">
                    {project.architecture}
                  </p>
                </section>

                <section>
                  <h3 className="font-mono text-[12px] text-[var(--text-muted)]">
                    Key engineering highlights
                  </h3>
                  <ul className="mt-2 space-y-2">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-[var(--text-secondary)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h3 className="font-mono text-[12px] text-[var(--text-muted)]">
                    Stack
                  </h3>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-raised)] px-2.5 py-1 font-mono text-[12px] text-[var(--text-primary)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </section>

                <div className="rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-deep)] p-4">
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    Scope &amp; impact
                  </p>
                  <p className="mt-1 text-[13px] leading-[1.6] text-[var(--text-primary)]">
                    {project.impactNote}
                  </p>
                </div>
              </div>
            </div>

            {/* Footer actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-deep)] px-5 py-4 sm:px-6">
              <Link
                href={`/projects/${project.slug}`}
                onClick={onClose}
                className="inline-flex h-10 items-center gap-1.5 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-raised)] px-4 text-[13px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)]"
              >
                <span>Open full case study</span>
                <ExternalLink size={14} strokeWidth={1.5} />
              </Link>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-[8px] bg-[var(--text-primary)] px-4 text-[13px] font-medium text-[var(--bg-page)] transition-colors duration-150 hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                >
                  <span>Visit live site</span>
                  <ArrowUpRight size={15} strokeWidth={1.5} />
                </a>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
