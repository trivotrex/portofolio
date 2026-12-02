import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { PrintResumeButton } from "@/components/sections/PrintResumeButton";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Resume",
  description: `Curriculum vitae and technical resume for ${PROFILE.name} — Data Science, Full-Stack Engineering, Universitas Ciputra Leadership, and Certifications.`,
};

export default function ResumePage() {
  const shippedProjects = PROJECTS.filter((p) => p.featured);

  return (
    <div className="min-h-screen bg-[var(--bg-page)] pb-24 text-[var(--text-primary)]">
      <Navbar />

      <main id="main-content" className="mx-auto max-w-4xl px-6 py-10 lg:px-8 lg:py-14">
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-2 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-card)] px-4 text-[13px] font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft size={16} strokeWidth={1.5} />
            <span>Back to portfolio</span>
          </Link>

          <PrintResumeButton />
        </div>

        {/* Printable CV Sheet */}
        <article className="print-sheet rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 sm:p-10">
          <header className="border-b border-[var(--border-hairline)] pb-6">
            <h1 className="text-[28px] font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-[32px]">
              {PROFILE.name}
            </h1>
            <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
              Data Science · Full-Stack Software Engineering · Creative Craft
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[12px] text-[var(--text-muted)]">
              <span>{PROFILE.location}</span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--text-primary)]"
              >
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--text-primary)]"
              >
                github.com/trivotrex
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--text-primary)]"
              >
                LinkedIn
              </a>
              <a
                href={PROFILE.links.piano}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--text-primary)]"
              >
                linktr.ee/trivmuse
              </a>
            </div>
          </header>

          {/* Education */}
          <section className="mt-6 border-b border-[var(--border-hairline)] pb-6">
            <h2 className="font-mono text-[12px] text-[var(--text-muted)]">
              Education
            </h2>
            <div className="mt-3 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <div>
                <h3 className="text-[16px] font-medium text-[var(--text-primary)]">
                  {PROFILE.education.institution}
                </h3>
                <p className="text-[14px] text-[var(--text-secondary)]">
                  {PROFILE.education.program}
                </p>
              </div>
              <span className="font-mono text-[12px] text-[var(--accent)]">
                {PROFILE.education.scholarship}
              </span>
            </div>
            <p className="mt-2 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
              {PROFILE.education.detail}
            </p>
          </section>

          {/* Campus Leadership & Committees */}
          <section className="mt-6 border-b border-[var(--border-hairline)] pb-6">
            <h2 className="font-mono text-[12px] text-[var(--text-muted)]">
              Campus leadership &amp; committees (Universitas Ciputra)
            </h2>
            <div className="mt-4 space-y-4">
              {PROFILE.committees.map((committee) => (
                <div key={committee.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[15px] font-medium text-[var(--text-primary)]">
                      {committee.fullName}{" "}
                      <span className="font-normal text-[var(--accent)]">
                        — {committee.role}
                      </span>
                    </h3>
                    <span className="font-mono text-[12px] tabular-nums text-[var(--text-muted)]">
                      {committee.institution} · {committee.period}
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                    {committee.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Selected Shipped Projects */}
          <section className="mt-6 border-b border-[var(--border-hairline)] pb-6">
            <h2 className="font-mono text-[12px] text-[var(--text-muted)]">
              Selected shipped software
            </h2>
            <div className="mt-4 space-y-5">
              {shippedProjects.map((project) => (
                <div key={project.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-2">
                      <h3 className="text-[16px] font-medium text-[var(--text-primary)]">
                        {project.title}
                      </h3>
                      <span className="text-[13px] text-[var(--text-secondary)]">
                        — {project.subtitle}
                      </span>
                    </div>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[12px] text-[var(--accent)] hover:underline"
                      >
                        <span>{project.domainLabel}</span>
                        <ArrowUpRight size={13} strokeWidth={1.5} className="no-print" />
                      </a>
                    )}
                  </div>
                  <p className="mt-1 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                    {project.summary}
                  </p>
                  <p className="mt-1.5 font-mono text-[12px] text-[var(--text-muted)]">
                    Stack: {project.stack.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Capabilities */}
          <section className="mt-6 border-b border-[var(--border-hairline)] pb-6">
            <h2 className="font-mono text-[12px] text-[var(--text-muted)]">
              Technical capabilities
            </h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-3">
              {PROFILE.capabilities.map((group) => (
                <div key={group.index}>
                  <h3 className="text-[14px] font-medium text-[var(--text-primary)]">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-[1.55] text-[var(--text-secondary)]">
                    {group.items.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Credentials & Honors */}
          <section className="mt-6">
            <h2 className="font-mono text-[12px] text-[var(--text-muted)]">
              Verified certifications &amp; honors ({PROFILE.achievements.length})
            </h2>
            <ul className="mt-3 space-y-2.5">
              {PROFILE.achievements.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col justify-between gap-1 text-[14px] sm:flex-row sm:items-baseline"
                >
                  <span className="font-medium text-[var(--text-primary)]">
                    {item.title}{" "}
                    <span className="font-normal text-[var(--text-secondary)]">
                      — {item.issuer}
                      {item.validThrough ? ` (Valid through ${item.validThrough})` : ""}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-[12px] tabular-nums text-[var(--text-muted)]">
                    {item.verifyUrl ? (
                      <a
                        href={item.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--accent)] hover:underline"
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
