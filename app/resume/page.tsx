import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SubpageHeader } from "@/components/hud/SubpageHeader";
import { PrintResumeButton } from "@/components/sections/PrintResumeButton";
import { PROFILE } from "@/data/profile";
import { FLAGSHIP_PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Resume",
  description: `Curriculum vitae and technical resume for ${PROFILE.name} — Data Science, Full-Stack Engineering, Universitas Ciputra Leadership, and Certifications.`,
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] pb-24 text-[var(--ink-primary)]">
      <SubpageHeader />

      <main
        id="main-content"
        className="mx-auto max-w-4xl px-5 py-10 sm:px-8 lg:py-14"
      >
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-2 border border-[var(--hairline)] bg-[var(--bg-surface)] px-4 font-mono text-[11px] tracking-[0.08em] text-[var(--ink-secondary)] transition-colors hover:border-[var(--hairline-strong)] hover:text-[var(--ink-primary)]"
          >
            <ArrowLeft size={14} strokeWidth={1.5} />
            <span>BACK TO PORTFOLIO</span>
          </Link>

          <PrintResumeButton />
        </div>

        <article className="print-sheet border border-[var(--hairline)] bg-[var(--bg-surface)] p-6 backdrop-blur-md sm:p-10">
          <header className="border-b border-[var(--hairline)] pb-6">
            <h1 className="text-[28px] font-semibold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-[34px]">
              {PROFILE.name}
            </h1>
            <p className="mt-1 text-[15px] text-[var(--ink-secondary)]">
              Data Science · Full-Stack Software Engineering · Spatial WebGL
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-[var(--ink-telemetry)]">
              <span>{PROFILE.location}</span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="underline decoration-[var(--hairline-strong)] underline-offset-4 hover:text-[var(--ink-primary)]"
              >
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--ink-primary)]"
              >
                github.com/trivotrex
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--ink-primary)]"
              >
                LinkedIn
              </a>
              <a
                href={PROFILE.links.piano}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--ink-primary)]"
              >
                linktr.ee/trivmuse
              </a>
            </div>
          </header>

          {/* Education */}
          <section className="mt-6 border-b border-[var(--hairline)] pb-6">
            <h2 className="font-mono text-[11px] tracking-[0.12em] text-[var(--ink-telemetry)]">
              EDUCATION
            </h2>
            <div className="mt-3 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <div>
                <h3 className="text-[16px] font-medium text-[var(--ink-primary)]">
                  {PROFILE.education.institution}
                </h3>
                <p className="text-[14px] text-[var(--ink-secondary)]">
                  {PROFILE.education.program}
                </p>
              </div>
              <span className="font-mono text-[11px] text-[var(--signal-accent)]">
                {PROFILE.education.scholarship}
              </span>
            </div>
            <p className="mt-2 text-[14px] leading-[1.6] text-[var(--ink-secondary)]">
              {PROFILE.education.detail}
            </p>
          </section>

          {/* Campus Leadership & Committees */}
          <section className="mt-6 border-b border-[var(--hairline)] pb-6">
            <h2 className="font-mono text-[11px] tracking-[0.12em] text-[var(--ink-telemetry)]">
              CAMPUS LEADERSHIP &amp; COMMITTEES ({PROFILE.education.institution.toUpperCase()})
            </h2>
            <div className="mt-4 space-y-4">
              {PROFILE.committees.map((committee) => (
                <div key={committee.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[15px] font-medium text-[var(--ink-primary)]">
                      {committee.fullName}{" "}
                      <span className="font-normal text-[var(--signal-accent)]">
                        — {committee.role}
                      </span>
                    </h3>
                    <span className="font-mono text-[11px] tabular-nums text-[var(--ink-telemetry)]">
                      {committee.institution} · {committee.period}
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] leading-[1.6] text-[var(--ink-secondary)]">
                    {committee.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Selected Flagship Projects */}
          <section className="mt-6 border-b border-[var(--hairline)] pb-6">
            <h2 className="font-mono text-[11px] tracking-[0.12em] text-[var(--ink-telemetry)]">
              SELECTED SOFTWARE &amp; DATA PROJECTS
            </h2>
            <div className="mt-4 space-y-5">
              {FLAGSHIP_PROJECTS.map((project) => (
                <div key={project.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-2">
                      <h3 className="text-[16px] font-medium text-[var(--ink-primary)]">
                        {project.title}
                      </h3>
                      <span className="text-[13px] text-[var(--ink-secondary)]">
                        — {project.subtitle}
                      </span>
                    </div>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--signal-accent)] hover:underline"
                      >
                        <span>{project.domainLabel}</span>
                        <ArrowUpRight size={12} strokeWidth={1.5} className="no-print" />
                      </a>
                    )}
                  </div>
                  <p className="mt-1 text-[14px] leading-[1.6] text-[var(--ink-secondary)]">
                    {project.summary}
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] text-[var(--ink-telemetry)]">
                    Stack: {project.stack.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Capabilities */}
          <section className="mt-6 border-b border-[var(--hairline)] pb-6">
            <h2 className="font-mono text-[11px] tracking-[0.12em] text-[var(--ink-telemetry)]">
              TECHNICAL CAPABILITIES
            </h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-3">
              {PROFILE.capabilities.map((group) => (
                <div key={group.index}>
                  <h3 className="text-[14px] font-medium text-[var(--ink-primary)]">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-[1.55] text-[var(--ink-secondary)]">
                    {group.items.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Credentials */}
          <section className="mt-6">
            <h2 className="font-mono text-[11px] tracking-[0.12em] text-[var(--ink-telemetry)]">
              VERIFIED CERTIFICATIONS &amp; HONORS ({PROFILE.achievements.length})
            </h2>
            <ul className="mt-3 space-y-2.5">
              {PROFILE.achievements.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col justify-between gap-1 text-[14px] sm:flex-row sm:items-baseline"
                >
                  <span className="font-medium text-[var(--ink-primary)]">
                    {item.title}{" "}
                    <span className="font-normal text-[var(--ink-secondary)]">
                      — {item.issuer}
                      {item.validThrough ? ` (Valid through ${item.validThrough})` : ""}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-[11px] tabular-nums text-[var(--ink-telemetry)]">
                    {item.verifyUrl ? (
                      <a
                        href={item.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--signal-accent)] hover:underline"
                      >
                        {item.issuedDate} · Credly
                      </a>
                    ) : (
                      item.issuedDate
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </main>
    </div>
  );
}
