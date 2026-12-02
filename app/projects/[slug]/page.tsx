import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { ContactFooter } from "@/components/sections/ContactFooter";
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
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      <Navbar />

      <main id="main-content" className="mx-auto max-w-5xl px-6 py-12 lg:px-8 lg:py-16">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-card)] px-3.5 py-2 text-[13px] font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft size={15} strokeWidth={1.5} />
          <span>Back to selected work</span>
        </Link>

        {/* Title & Action header */}
        <header className="mt-8 border-b border-[var(--border-hairline)] pb-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[12px] text-[var(--text-muted)]">
            <span className="tabular-nums text-[var(--accent)]">
              {project.index}
            </span>
            <span>/</span>
            <span>{project.category}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>

          <div className="mt-3 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-[34px] font-medium leading-[1.1] tracking-[-0.025em] text-[var(--text-primary)] sm:text-[44px]">
                {project.title}
              </h1>
              <p className="mt-2 text-[17px] text-[var(--text-secondary)] sm:text-[19px]">
                {project.subtitle}
              </p>
            </div>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-[8px] bg-[var(--text-primary)] px-5 text-[14px] font-medium text-[var(--bg-page)] transition-colors duration-150 hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
              >
                <span>Visit {project.domainLabel}</span>
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </a>
            )}
          </div>

          {/* Metadata strip */}
          <dl className="mt-6 grid grid-cols-2 gap-4 rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-4 sm:grid-cols-4">
            <div>
              <dt className="font-mono text-[11px] text-[var(--text-muted)]">
                Role
              </dt>
              <dd className="mt-1 text-[14px] font-medium text-[var(--text-primary)]">
                {project.role}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] text-[var(--text-muted)]">
                Category
              </dt>
              <dd className="mt-1 text-[14px] font-medium text-[var(--text-primary)]">
                {project.category}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] text-[var(--text-muted)]">
                Status
              </dt>
              <dd className="mt-1 text-[14px] font-medium text-[var(--text-primary)]">
                {project.status}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] text-[var(--text-muted)]">
                Domain
              </dt>
              <dd className="mt-1 font-mono text-[13px] text-[var(--text-secondary)]">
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
              <h2 className="font-mono text-[12px] text-[var(--text-muted)]">
                Overview
              </h2>
              <p className="mt-2 text-[16px] leading-[1.7] text-[var(--text-primary)]">
                {project.summary}
              </p>
            </section>

            <section>
              <h2 className="font-mono text-[12px] text-[var(--text-muted)]">
                Problem statement
              </h2>
              <p className="mt-2 text-[15px] leading-[1.7] text-[var(--text-secondary)]">
                {project.problem}
              </p>
            </section>

            <section>
              <h2 className="font-mono text-[12px] text-[var(--text-muted)]">
                System architecture &amp; implementation
              </h2>
              <p className="mt-2 text-[15px] leading-[1.7] text-[var(--text-secondary)]">
                {project.architecture}
              </p>
            </section>

            <section>
              <h2 className="font-mono text-[12px] text-[var(--text-muted)]">
                Key highlights
              </h2>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[15px] leading-[1.6] text-[var(--text-secondary)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Sidebar Stack & Impact */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5">
              <h2 className="font-mono text-[12px] text-[var(--text-muted)]">
                Tech stack
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-raised)] px-2.5 py-1 font-mono text-[12px] text-[var(--text-primary)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5">
              <h2 className="font-mono text-[12px] text-[var(--text-muted)]">
                Scope &amp; impact
              </h2>
              <p className="mt-2 text-[14px] leading-[1.65] text-[var(--text-secondary)]">
                {project.impactNote}
              </p>
            </div>
          </aside>
        </div>

        {/* Previous / Next Navigation */}
        <nav
          aria-label="More case studies"
          className="mt-16 grid gap-4 border-t border-[var(--border-hairline)] pt-8 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="flex items-center justify-between rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-4 transition-colors duration-150 hover:border-[var(--border-strong)]"
          >
            <div>
              <p className="font-mono text-[11px] text-[var(--text-muted)]">
                Previous
              </p>
              <p className="mt-1 text-[15px] font-medium text-[var(--text-primary)]">
                {prevProject.title}
              </p>
            </div>
            <ArrowLeft size={16} strokeWidth={1.5} className="text-[var(--text-muted)]" />
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="flex items-center justify-between rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-4 transition-colors duration-150 hover:border-[var(--border-strong)]"
          >
            <div>
              <p className="font-mono text-[11px] text-[var(--text-muted)]">
                Next
              </p>
              <p className="mt-1 text-[15px] font-medium text-[var(--text-primary)]">
                {nextProject.title}
              </p>
            </div>
            <ArrowRight size={16} strokeWidth={1.5} className="text-[var(--text-muted)]" />
          </Link>
        </nav>
      </main>

      <ContactFooter />
    </div>
  );
}
