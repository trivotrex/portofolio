import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { SubpageHeader } from "@/components/hud/SubpageHeader";
import { ProjectGalleryClient } from "@/components/projects/ProjectGalleryClient";
import { PROJECTS, getProjectBySlug } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.summary,
    openGraph: {
      title: `${project.title} — ${project.subtitle}`,
      description: project.summary,
      images: project.previewImage ? [{ url: project.previewImage.src }] : undefined,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIdx = PROJECTS.findIndex((item) => item.slug === project.slug);
  const prevProject =
    currentIdx > 0 ? PROJECTS[currentIdx - 1] : PROJECTS[PROJECTS.length - 1];
  const nextProject =
    currentIdx < PROJECTS.length - 1 ? PROJECTS[currentIdx + 1] : PROJECTS[0];

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <SubpageHeader />

      <main
        id="main-content"
        className="mx-auto max-w-5xl px-5 py-12 sm:px-8 lg:py-16"
      >
        <Link
          href="/#artifacts"
          className="inline-flex items-center gap-2 border border-[var(--hairline)] bg-[var(--bg-surface)] px-3.5 py-2 font-mono text-[11px] tracking-[0.08em] text-[var(--ink-secondary)] transition-colors hover:border-[var(--hairline-strong)] hover:text-[var(--ink-primary)]"
        >
          <ArrowLeft size={14} strokeWidth={1.5} />
          <span>BACK TO ARTIFACTS</span>
        </Link>

        {/* Title & Action header */}
        <header className="mt-8 border-b border-[var(--hairline)] pb-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[var(--ink-telemetry)]">
            <span className="tabular-nums text-[var(--signal-accent)]">
              {project.index}
            </span>
            <span>{"//"}</span>
            <span>{project.category.toUpperCase()}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>

          <div className="mt-3 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[44px]">
                {project.title}
              </h1>
              <p className="mt-2 text-[17px] text-[var(--ink-secondary)] sm:text-[19px]">
                {project.subtitle}
              </p>
            </div>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 bg-[var(--ink-primary)] px-5 font-mono text-[11px] tracking-[0.08em] text-[var(--bg-canvas)] transition-opacity hover:opacity-88"
              >
                <span>VISIT {project.domainLabel.toUpperCase()}</span>
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </a>
            )}
          </div>

          {/* Metadata strip */}
          <dl className="mt-6 grid grid-cols-2 border border-[var(--hairline)] bg-[var(--bg-surface)] sm:grid-cols-4">
            <div className="border-b border-r border-[var(--hairline)] p-4 sm:border-b-0">
              <dt className="font-mono text-[10px] tracking-[0.1em] text-[var(--ink-telemetry)]">
                ROLE
              </dt>
              <dd className="mt-1 text-[13px] font-medium text-[var(--ink-primary)]">
                {project.role}
              </dd>
            </div>
            <div className="border-b border-[var(--hairline)] p-4 sm:border-b-0 sm:border-r">
              <dt className="font-mono text-[10px] tracking-[0.1em] text-[var(--ink-telemetry)]">
                CATEGORY
              </dt>
              <dd className="mt-1 text-[13px] font-medium text-[var(--ink-primary)]">
                {project.category}
              </dd>
            </div>
            <div className="border-r border-[var(--hairline)] p-4">
              <dt className="font-mono text-[10px] tracking-[0.1em] text-[var(--ink-telemetry)]">
                STATUS
              </dt>
              <dd className="mt-1 text-[13px] font-medium text-[var(--ink-primary)]">
                {project.status}
              </dd>
            </div>
            <div className="p-4">
              <dt className="font-mono text-[10px] tracking-[0.1em] text-[var(--ink-telemetry)]">
                DOMAIN
              </dt>
              <dd className="mt-1 font-mono text-[12px] text-[var(--ink-secondary)]">
                {project.domainLabel}
              </dd>
            </div>
          </dl>
        </header>

        {/* Visual Showcase */}
        <section className="mt-8" aria-label="Project visual preview">
          <ProjectGalleryClient project={project} />
        </section>

        {/* Case Study Narrative */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <section>
              <h2 className="font-mono text-[11px] tracking-[0.12em] text-[var(--ink-telemetry)]">
                01 // OVERVIEW
              </h2>
              <p className="mt-2 text-[16px] leading-[1.7] text-[var(--ink-primary)]">
                {project.summary}
              </p>
            </section>

            <section>
              <h2 className="font-mono text-[11px] tracking-[0.12em] text-[var(--ink-telemetry)]">
                02 // PROBLEM STATEMENT
              </h2>
              <p className="mt-2 text-[15px] leading-[1.7] text-[var(--ink-secondary)]">
                {project.problem}
              </p>
            </section>

            <section>
              <h2 className="font-mono text-[11px] tracking-[0.12em] text-[var(--ink-telemetry)]">
                03 // SYSTEM ARCHITECTURE
              </h2>
              <p className="mt-2 text-[15px] leading-[1.7] text-[var(--ink-secondary)]">
                {project.architecture}
              </p>
            </section>

            <section>
              <h2 className="font-mono text-[11px] tracking-[0.12em] text-[var(--ink-telemetry)]">
                04 // KEY HIGHLIGHTS
              </h2>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[15px] leading-[1.6] text-[var(--ink-secondary)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[var(--signal-accent)]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="border border-[var(--hairline)] bg-[var(--bg-surface)] p-5">
              <h2 className="font-mono text-[11px] tracking-[0.12em] text-[var(--ink-telemetry)]">
                TECH STACK
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="border border-[var(--hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-primary)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[var(--hairline)] bg-[var(--bg-surface)] p-5">
              <h2 className="font-mono text-[11px] tracking-[0.12em] text-[var(--ink-telemetry)]">
                SCOPE &amp; IMPACT
              </h2>
              <p className="mt-2 text-[14px] leading-[1.65] text-[var(--ink-secondary)]">
                {project.impactNote}
              </p>
            </div>
          </aside>
        </div>

        {/* Previous / Next Navigation */}
        <nav
          aria-label="More case studies"
          className="mt-16 grid gap-4 border-t border-[var(--hairline)] pt-8 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="flex items-center justify-between border border-[var(--hairline)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--hairline-strong)]"
          >
            <div>
              <p className="font-mono text-[10px] tracking-[0.1em] text-[var(--ink-telemetry)]">
                PREVIOUS
              </p>
              <p className="mt-1 text-[15px] font-medium text-[var(--ink-primary)]">
                {prevProject.title}
              </p>
            </div>
            <ArrowLeft size={16} strokeWidth={1.5} className="text-[var(--ink-telemetry)]" />
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="flex items-center justify-between border border-[var(--hairline)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--hairline-strong)]"
          >
            <div>
              <p className="font-mono text-[10px] tracking-[0.1em] text-[var(--ink-telemetry)]">
                NEXT
              </p>
              <p className="mt-1 text-[15px] font-medium text-[var(--ink-primary)]">
                {nextProject.title}
              </p>
            </div>
            <ArrowRight size={16} strokeWidth={1.5} className="text-[var(--ink-telemetry)]" />
          </Link>
        </nav>
      </main>
    </div>
  );
}
