"use client";

import { ArrowDownRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import type { ProjectItem } from "@/types/portfolio";
import { FlagshipDeck } from "@/components/hero/FlagshipDeck";
import { useTheme } from "@/components/providers/ThemeProvider";
import Threads from "@/components/reactbits/Threads";
import BlurText from "@/components/reactbits/BlurText";
import Magnet from "@/components/reactbits/Magnet";
import CountUp from "@/components/reactbits/CountUp";

interface HeroSectionProps {
  featuredProjects: ProjectItem[];
  onInspectProject: (slug: string) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection({
  featuredProjects,
  onInspectProject,
}: HeroSectionProps) {
  const { theme } = useTheme();
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <section
      aria-label="Introduction"
      className="relative overflow-hidden border-b border-[var(--border-hairline)]"
    >
      {/* Subtle cursor-reactive acoustic WebGL strings backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_90%_85%_at_50%_45%,black_40%,transparent_100%)]"
      >
        <Threads
          color={theme === "dark" ? "#d49b54" : "#9a631f"}
          accentColor={theme === "dark" ? "#efe9de" : "#5e554a"}
          amplitude={0.85}
          distance={0.28}
          lineCount={16}
          thickness={1.1}
          speed={0.45}
          opacity={theme === "dark" ? 0.24 : 0.14}
          enableMouseInteraction={!prefersReducedMotion}
          paused={prefersReducedMotion}
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-12 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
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

          <h1 className="mt-5 text-[36px] font-medium leading-[1.04] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[48px] lg:text-[56px]">
            {prefersReducedMotion ? (
              PROFILE.headline
            ) : (
              <BlurText
                text={PROFILE.headline}
                delay={45}
                animateBy="words"
                direction="bottom"
                stepDuration={0.32}
                blur={8}
                distance={14}
                trigger="load"
                className="text-[36px] font-medium leading-[1.04] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[48px] lg:text-[56px]"
              />
            )}
          </h1>

          <p className="mt-6 max-w-[34rem] text-[16px] leading-[1.6] text-[var(--text-secondary)] sm:text-[18px]">
            {PROFILE.subhead}
          </p>

          {/* Unslop CTA pair: 1 Primary + 1 Secondary */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Magnet
              padding={48}
              magnetStrength={6}
              maxOffset={10}
              disabled={prefersReducedMotion}
            >
              <a
                href="#work"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] bg-[var(--text-primary)] px-5 text-[14px] font-medium text-[var(--bg-page)] shadow-[var(--highlight-top)] transition-colors duration-150 hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
              >
                <span>Explore projects</span>
                <ArrowDownRight size={16} strokeWidth={1.5} />
              </a>
            </Magnet>

            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-raised)] px-5 text-[14px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)]"
            >
              Contact me
            </a>
          </div>

          {/* Compact tabular proof metrics */}
          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-[var(--border-hairline)] pt-6">
            <div>
              <dt className="font-mono text-[12px] text-[var(--text-muted)]">
                Shipped works
              </dt>
              <dd className="mt-1 font-mono text-[24px] font-medium leading-none tabular-nums text-[var(--text-primary)]">
                <CountUp to={PROJECTS.length} duration={1.1} trigger="view" />
              </dd>
            </div>
            <div className="border-l border-[var(--border-hairline)] pl-4">
              <dt className="font-mono text-[12px] text-[var(--text-muted)]">
                Credentials
              </dt>
              <dd className="mt-1 font-mono text-[24px] font-medium leading-none tabular-nums text-[var(--accent)]">
                <CountUp
                  to={PROFILE.achievements.length}
                  duration={1.2}
                  trigger="view"
                />
              </dd>
            </div>
            <div className="border-l border-[var(--border-hairline)] pl-4">
              <dt className="font-mono text-[12px] text-[var(--text-muted)]">
                UC committees
              </dt>
              <dd className="mt-1 font-mono text-[24px] font-medium leading-none tabular-nums text-[var(--text-primary)]">
                <CountUp
                  to={PROFILE.committees.length}
                  duration={1.0}
                  trigger="view"
                />
              </dd>
            </div>
          </dl>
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
