"use client";

import { useState } from "react";
import { PROJECT_CATEGORIES } from "@/data/projects";
import type { ProjectCategory, ProjectItem } from "@/types/portfolio";
import { ProjectCard } from "@/components/projects/ProjectCard";
import DecryptedText from "@/components/reactbits/DecryptedText";

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onOpenCaseStudy: (slug: string) => void;
}

export function ProjectsSection({
  projects,
  onOpenCaseStudy,
}: ProjectsSectionProps) {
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
  const leadProject = isDefaultAll ? filtered[0] : undefined;
  const pairedFlagships = isDefaultAll ? filtered.slice(1, 3) : [];
  const secondaryProjects = isDefaultAll ? filtered.slice(3) : [];

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b border-[var(--border-hairline)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Header + Category Filters */}
        <div className="flex flex-col gap-5">
          <div>
            <p className="font-mono text-[12px] text-[var(--text-muted)]">
              <DecryptedText
                text="01 · Selected work"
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
                  className={`inline-flex h-9 items-center gap-2 rounded-[8px] border px-3 text-[13px] font-medium transition-colors duration-150 ${
                    active
                      ? "border-[var(--accent)] bg-[var(--bg-raised)] text-[var(--text-primary)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>{category}</span>
                  <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                    {countFor(category)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Varied editorial rhythm when "All" is active */}
        {isDefaultAll ? (
          <div className="mt-10 space-y-6">
            {leadProject && (
              <ProjectCard
                project={leadProject}
                layout="wide"
                onOpenCaseStudy={onOpenCaseStudy}
              />
            )}

            {pairedFlagships.length > 0 && (
              <div className="grid gap-6 md:grid-cols-2">
                {pairedFlagships.map((project) => (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    layout="standard"
                    onOpenCaseStudy={onOpenCaseStudy}
                  />
                ))}
              </div>
            )}

            {secondaryProjects.length > 0 && (
              <div className="pt-4">
                <div className="mb-4 flex items-center justify-between border-t border-[var(--border-hairline)] pt-6">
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
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filtered.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                layout="standard"
                onOpenCaseStudy={onOpenCaseStudy}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
