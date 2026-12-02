"use client";

import Link from "next/link";
import { ArrowDownRight, FileText } from "lucide-react";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import type { ProjectItem } from "@/types/portfolio";
import { FlagshipDeck } from "@/components/hero/FlagshipDeck";

interface HeroSectionProps {
  featuredProjects: ProjectItem[];
  onInspectProject: (slug: string) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection({
  featuredProjects,
  onInspectProject,
}: HeroSectionProps) {
  return (
    <section
      aria-label="Introduction"
      className="border-b border-[var(--border-hairline)]"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-12 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Left identity & CTA column */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, ease: EASE }}
          className="min-w-0 lg:col-span-5"
        >
          <div className="flex items-start gap-2 font-mono text-[12px] leading-[1.45] text-[var(--text-secondary)]">
            <span
              aria-hidden="true"
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--positive)]"
            />
            <span>
              {PROFILE.location} · {PROFILE.availability}
            </span>
          </div>

          <h1 className="mt-5 text-[36px] font-medium leading-[1.06] tracking-[-0.025em] text-[var(--text-primary)] sm:text-[48px] lg:text-[52px]">
            {PROFILE.headline}
          </h1>

          <p className="mt-5 max-w-[34rem] text-[16px] leading-[1.6] text-[var(--text-secondary)] sm:text-[18px]">
            {PROFILE.subhead}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-[8px] bg-[var(--text-primary)] px-5 text-[14px] font-medium text-[var(--bg-page)] transition-colors duration-150 hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
            >
              <span>Explore projects</span>
              <ArrowDownRight size={16} strokeWidth={1.5} />
            </a>

            <a
              href="#contact"
              className="inline-flex h-11 items-center justify-center rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-raised)] px-5 text-[14px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)]"
            >
              Contact me
            </a>

            <Link
              href="/resume"
              className="inline-flex h-11 items-center gap-1.5 px-3 text-[14px] text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
            >
              <FileText size={16} strokeWidth={1.5} />
              <span>Resume</span>
            </Link>
          </div>
        </motion.div>

        {/* Right interactive flagship preview deck */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: EASE }}
          className="min-w-0 lg:col-span-7"
        >
          <FlagshipDeck
            projects={featuredProjects}
            onInspect={onInspectProject}
          />
        </motion.div>
      </div>
    </section>
  );
}
