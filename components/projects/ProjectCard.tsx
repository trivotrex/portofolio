"use client";

import Image from "next/image";
import { ArrowUpRight, Layers } from "lucide-react";
import { motion } from "framer-motion";
import type { ProjectItem } from "@/types/portfolio";
import { WaygoAtlasPreview } from "@/components/projects/WaygoAtlasPreview";
import { PianoMediaPreview } from "@/components/projects/PianoMediaPreview";
import { useTheme } from "@/components/providers/ThemeProvider";
import SpotlightCard from "@/components/reactbits/SpotlightCard";

interface ProjectCardProps {
  project: ProjectItem;
  layout?: "wide" | "standard" | "compact";
  onOpenCaseStudy: (slug: string) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function ProjectCard({
  project,
  layout = "standard",
  onOpenCaseStudy,
}: ProjectCardProps) {
  const { theme } = useTheme();
  const isWide = layout === "wide";
  const isCompact = layout === "compact";

  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.34, ease: EASE }}
    >
      <SpotlightCard
        spotlightColor={
          theme === "dark"
            ? "rgba(212, 155, 84, 0.14)"
            : "rgba(154, 99, 31, 0.10)"
        }
        intensity={0.75}
        spotlightSize={360}
        borderGlow={0.35}
        theme={theme}
        className={`group flex flex-col !rounded-[16px] !border !border-[var(--border-hairline)] !bg-[var(--bg-card)] !p-0 transition-colors duration-150 hover:!border-[var(--border-strong)] ${
          isWide ? "lg:grid lg:grid-cols-12" : ""
        }`}
      >
        {/* Visual Surface */}
        <div
          className={`relative min-w-0 overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-deep)] ${
            isWide
              ? "aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[340px] lg:border-b-0 lg:border-r"
              : project.previewType === "waygo-atlas"
                ? "min-h-[280px] sm:aspect-[16/10]"
                : isCompact
                  ? "aspect-[16/9]"
                  : "aspect-[16/10]"
          }`}
        >
          {project.previewType === "waygo-atlas" ? (
            <WaygoAtlasPreview compact />
          ) : project.previewType === "piano-media" ? (
            <PianoMediaPreview />
          ) : project.previewImage ? (
            <Image
              src={project.previewImage.src}
              alt={project.previewImage.alt}
              fill
              sizes={
                isWide
                  ? "(max-width: 1024px) 100vw, 58vw"
                  : "(max-width: 768px) 100vw, 48vw"
              }
              className="object-cover object-top"
            />
          ) : null}
        </div>

        {/* Content & Actions */}
        <div
          className={`flex min-w-0 flex-1 flex-col justify-between p-6 ${
            isWide ? "lg:col-span-5 lg:p-6" : ""
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 font-mono text-[12px] text-[var(--text-muted)]">
                <span className="tabular-nums text-[var(--accent)]">
                  {project.index}
                </span>
                <span>/</span>
                <span>{project.category}</span>
              </div>

              <span className="inline-flex items-center gap-2 font-mono text-[12px] text-[var(--text-secondary)]">
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${
                    project.status === "Live"
                      ? "bg-[var(--positive)]"
                      : "bg-[var(--accent)]"
                  }`}
                />
                <span>{project.status}</span>
              </span>
            </div>

            <h3 className="mt-3 text-[20px] font-medium leading-[1.25] tracking-[-0.015em] text-[var(--text-primary)] sm:text-[22px]">
              {project.title}
            </h3>
            <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
              {project.subtitle}
            </p>

            <p className="mt-3 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
              {project.summary}
            </p>

            {isWide && (
              <div className="mt-4 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-deep)] p-4">
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  Architecture note
                </p>
                <p className="mt-1 text-[13px] leading-[1.55] text-[var(--text-secondary)]">
                  {project.architecture}
                </p>
              </div>
            )}

            {/* Stack list */}
            <ul
              aria-label={`${project.title} tech stack`}
              className="mt-4 flex flex-wrap gap-2"
            >
              {project.stack.slice(0, isCompact ? 4 : 5).map((tech) => (
                <li
                  key={tech}
                  className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-raised)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          {/* Card Footer Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-4">
            <button
              type="button"
              onClick={() => onOpenCaseStudy(project.slug)}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-raised)] px-4 text-[13px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Layers size={16} strokeWidth={1.5} />
              <span>Case study</span>
            </button>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-[8px] px-3 text-[13px] font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)]"
              >
                <span>Visit {project.domainLabel}</span>
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </a>
            )}
          </div>
        </div>
      </SpotlightCard>
    </motion.article>
  );
}
