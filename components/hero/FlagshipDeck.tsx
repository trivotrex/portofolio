"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Layers } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { ProjectItem } from "@/types/portfolio";
import { WaygoAtlasPreview } from "@/components/projects/WaygoAtlasPreview";
import { useTheme } from "@/components/providers/ThemeProvider";
import GlareHover from "@/components/reactbits/GlareHover";

interface FlagshipDeckProps {
  projects: ProjectItem[];
  onInspect: (slug: string) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function FlagshipDeck({ projects, onInspect }: FlagshipDeckProps) {
  const { theme } = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);
  const current = projects[activeIndex] ?? projects[0];

  if (!current) return null;

  return (
    <div className="overflow-hidden rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] shadow-[var(--shadow-floating)]">
      {/* Top chrome bar with project tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-deep)] px-4 py-3">
        <div
          role="tablist"
          aria-label="Flagship projects preview"
          className="flex flex-wrap items-center gap-1"
        >
          {projects.map((project, index) => {
            const active = index === activeIndex;
            return (
              <button
                key={project.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveIndex(index)}
                className={`inline-flex h-8 items-center gap-2 rounded-[8px] px-3 text-[13px] font-medium transition-colors duration-150 ${
                  active
                    ? "bg-[var(--bg-raised)] text-[var(--text-primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full transition-colors duration-150 ${
                    active ? "bg-[var(--accent)]" : "bg-[var(--border-strong)]"
                  }`}
                />
                <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                  {project.index}
                </span>
                <span>{project.title}</span>
              </button>
            );
          })}
        </div>

        {current.liveUrl && (
          <a
            href={current.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center gap-1.5 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-card)] px-3 font-mono text-[12px] text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--positive)]" />
            <span>{current.domainLabel}</span>
            <ArrowUpRight size={14} strokeWidth={1.5} />
          </a>
        )}
      </div>

      {/* Preview surface with GlareHover */}
      <GlareHover
        width="100%"
        height="100%"
        background="transparent"
        borderRadius="0px"
        borderColor="transparent"
        glareColor={theme === "dark" ? "#f3d9b1" : "#ffffff"}
        glareOpacity={theme === "dark" ? 0.14 : 0.25}
        glareAngle={-30}
        glareSize={260}
        transitionDuration={650}
        className="!block !border-0"
      >
        <div
          className={`relative w-full overflow-hidden bg-[var(--bg-deep)] ${
            current.previewType === "waygo-atlas"
              ? "min-h-[280px] sm:aspect-[16/10]"
              : "aspect-[16/10]"
          }`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.slug}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: EASE }}
              className="h-full w-full"
            >
              {current.previewType === "waygo-atlas" ? (
                <WaygoAtlasPreview compact />
              ) : current.previewImage ? (
                <Image
                  src={current.previewImage.src}
                  alt={current.previewImage.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="object-cover object-top"
                />
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>
      </GlareHover>

      {/* Footer metadata & drawer trigger */}
      <div className="flex flex-col gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-card)] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="min-w-0">
          <p className="truncate text-[14px] font-medium text-[var(--text-primary)]">
            {current.subtitle}
          </p>
          <p className="mt-1 truncate font-mono text-[12px] text-[var(--text-muted)]">
            {current.stack.slice(0, 4).join(" · ")}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onInspect(current.slug)}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-raised)] px-4 text-[13px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <Layers size={16} strokeWidth={1.5} />
          <span>Inspect case study</span>
        </button>
      </div>
    </div>
  );
}
