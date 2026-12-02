"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PROJECT_CATEGORIES } from "@/data/projects";
import type { ProjectCategory, ProjectItem } from "@/types/portfolio";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { StackingProjectCard } from "@/components/projects/StackingProjectCard";
import DecryptedText from "@/components/reactbits/DecryptedText";
import { EASE_EDITORIAL, SPRING_PILL } from "@/lib/motionConfig";

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onOpenCaseStudy: (slug: string) => void;
}

export function ProjectsSection({
  projects,
  onOpenCaseStudy,
}: ProjectsSectionProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((item) => item.category === selectedCategory);

  const countFor = (category: "All" | ProjectCategory) =>
    category === "All"
      ? projects.length
      : projects.filter((item) => item.category === category).length;

  const isDefaultAll = selectedCategory === "All";
  const flagshipProjects = isDefaultAll
    ? filtered.filter((item) => item.featured)
    : [];
  const secondaryProjects = isDefaultAll
    ? filtered.filter((item) => !item.featured)
    : [];

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b border-[var(--border-hairline)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Header + Shared-Layout Category Filters */}
        <div className="flex flex-col gap-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--accent)]">
                <DecryptedText
                  text="Act III · Selected Work"
                  animateOn="view"
                  sequential
                  speed={14}
                  maxIterations={3}
                  characters="0123456789ABCDEF·/"
                />
              </p>
              <h2
                id="work-heading"
                className="mt-2 text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[36px]"
              >
                Shipped products and design studies
              </h2>
            </div>

            <p className="font-mono text-[12px] tabular-nums text-[var(--text-muted)]">
              {filtered.length} {filtered.length === 1 ? "project" : "projects"}{" "}
              shown
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative inline-flex h-9 items-center gap-2 rounded-[8px] border px-3.5 text-[13px] font-medium transition-colors duration-150 ${
                    active
                      ? "border-[var(--accent)] text-[var(--text-primary)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={
                        prefersReducedMotion ? { duration: 0 } : SPRING_PILL
                      }
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-[7px] bg-[var(--bg-raised)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                  <span className="relative z-10 font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                    {countFor(category)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Stacking Showcase ("All") vs Filtered Grid */}
        <AnimatePresence mode="wait">
          {isDefaultAll ? (
            <motion.div
              key="all-stacking-view"
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -8 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.28,
                ease: EASE_EDITORIAL,
              }}
              className="mt-10"
            >
              {/* Flagship interactive stacking deck (sticky on desktop >= 768px, vertical stack on mobile) */}
              <div className="space-y-6 md:space-y-10">
                {flagshipProjects.map((project, index) => (
                  <StackingProjectCard
                    key={project.slug}
                    project={project}
                    index={index}
                    total={flagshipProjects.length}
                    onOpenCaseStudy={onOpenCaseStudy}
                  />
                ))}
              </div>

              {/* Secondary Archive */}
              {secondaryProjects.length > 0 && (
                <div className="mt-14 pt-4">
                  <div className="mb-5 flex items-center justify-between border-t border-[var(--border-hairline)] pt-6">
                    <p className="font-mono text-[12px] text-[var(--text-muted)]">
                      Design systems &amp; creative archive
                    </p>
                    <p className="font-mono text-[12px] tabular-nums text-[var(--text-muted)]">
                      {secondaryProjects.length} entries
                    </p>
                  </div>
                  <div className="grid gap-6 md:grid-cols-2">
                    {secondaryProjects.map((project) => (
                      <ProjectCard
                        key={project.slug}
                        project={project}
                        layout="compact"
                        onOpenCaseStudy={onOpenCaseStudy}
                      />
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key={`filtered-${selectedCategory}`}
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -8 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.26,
                ease: EASE_EDITORIAL,
              }}
              className="mt-10 grid gap-6 md:grid-cols-2"
            >
              {filtered.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  layout="standard"
                  onOpenCaseStudy={onOpenCaseStudy}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
