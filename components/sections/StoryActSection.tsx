"use client";

import { useRef } from "react";
import { ArrowUpRight, Compass, Database, Music2 } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { PROFILE } from "@/data/profile";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { STORY_MOTION } from "@/lib/motionConfig";

const NARRATIVE_STATEMENT =
  "At Universitas Ciputra, I pair Information Systems and Data Science with full-stack engineering — shipping Postgres-backed products, 3D geospatial tools, and tactile web interfaces guided by the discipline of classical piano.";

const NARRATIVE_WORDS = NARRATIVE_STATEMENT.split(" ");

interface PillarItem {
  index: string;
  label: string;
  title: string;
  metric: string;
  detail: string;
  target: string;
  cta: string;
  icon: React.ReactNode;
}

const CORE_PILLARS: PillarItem[] = [
  {
    index: "01",
    label: "Data & Systems",
    title: "Relational modeling & full-stack delivery",
    metric: "Diamond Scholarship (JUP)",
    detail:
      "Next.js App Router, TypeScript, and Supabase Postgres architectures designed for real campus and product workflows.",
    target: "#work",
    cta: "See shipped software",
    icon: <Database size={16} strokeWidth={1.5} />,
  },
  {
    index: "02",
    label: "Spatial & Tactile UI",
    title: "Interactive globes, stationery & motion",
    metric: "Waygo · Unfoldly",
    detail:
      "Scroll-driven 3D transit exploration and tactile digital keepsakes engineered for 60fps clarity across devices.",
    target: "#capabilities",
    cta: "Explore technical stack",
    icon: <Compass size={16} strokeWidth={1.5} />,
  },
  {
    index: "03",
    label: "Acoustic Craft & Leadership",
    title: "Classical piano phrasing & UC committees",
    metric: "trivmuse · UCDC · FYP · UCIC",
    detail:
      "Classical repertoire study trains structural clarity and steady tempo under pressure — habits carried into code and campus leadership.",
    target: "#about",
    cta: "Try the piano studio",
    icon: <Music2 size={16} strokeWidth={1.5} />,
  },
];

function IlluminatedWord({
  word,
  index,
  total,
  progress,
  reducedMotion,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const start = (index / total) * 0.82;
  const end = Math.min(1, start + STORY_MOTION.wordWindow + 0.08);
  const opacity = useTransform(
    progress,
    [start, end],
    reducedMotion
      ? [1, 1]
      : [STORY_MOTION.dimWordOpacity, STORY_MOTION.litWordOpacity]
  );

  return (
    <motion.span
      style={{ opacity }}
      className="mr-[0.26em] inline-block will-change-[opacity]"
    >
      {word}
    </motion.span>
  );
}

function PillarCard({
  pillar,
  index,
  progress,
  reducedMotion,
  onNavigate,
}: {
  pillar: PillarItem;
  index: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
  onNavigate: (target: string) => void;
}) {
  const bandStart = index * 0.28;
  const bandPeak = bandStart + 0.14;
  const bandEnd = Math.min(1, bandStart + 0.42);

  const opacity = useTransform(
    progress,
    index === 0
      ? [0, bandPeak, bandEnd, 1]
      : index === CORE_PILLARS.length - 1
        ? [0, bandStart, bandPeak, 1]
        : [0, bandStart, bandPeak, bandEnd, 1],
    reducedMotion
      ? index === 0
        ? [1, 1, 1, 1]
        : index === CORE_PILLARS.length - 1
          ? [1, 1, 1, 1]
          : [1, 1, 1, 1, 1]
      : index === 0
        ? [1, 1, 0.55, 0.5]
        : index === CORE_PILLARS.length - 1
          ? [0.42, 0.48, 1, 1]
          : [0.42, 0.48, 1, 0.58, 0.52]
  );

  const y = useTransform(
    progress,
    [bandStart, bandPeak],
    reducedMotion ? [0, 0] : [14, 0]
  );

  const scale = useTransform(
    progress,
    index === 0
      ? [0, bandEnd]
      : index === CORE_PILLARS.length - 1
        ? [bandStart, bandPeak]
        : [bandStart, bandPeak, bandEnd],
    reducedMotion
      ? index === 1
        ? [1, 1, 1]
        : [1, 1]
      : index === 0
        ? [1, 0.985]
        : index === CORE_PILLARS.length - 1
          ? [0.985, 1]
          : [0.985, 1, 0.985]
  );

  return (
    <motion.article
      style={{ opacity, y, scale }}
      className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 shadow-[var(--highlight-top)] transition-colors duration-200 hover:border-[var(--border-strong)] will-change-transform"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--accent)]">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-raised)] text-[var(--accent)]">
            {pillar.icon}
          </span>
          <span>
            {pillar.index} · {pillar.label}
          </span>
        </div>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          {pillar.metric}
        </span>
      </div>

      <h3 className="mt-3 text-[17px] font-medium leading-[1.3] tracking-[-0.01em] text-[var(--text-primary)]">
        {pillar.title}
      </h3>
      <p className="mt-2 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
        {pillar.detail}
      </p>

      <button
        type="button"
        onClick={() => onNavigate(pillar.target)}
        className="mt-4 inline-flex items-center gap-1.5 font-mono text-[12px] text-[var(--text-primary)] transition-colors duration-150 hover:text-[var(--accent)]"
      >
        <span>{pillar.cta}</span>
        <ArrowUpRight size={14} strokeWidth={1.5} />
      </button>
    </motion.article>
  );
}

export function StoryActSection() {
  const containerRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { scrollTo } = useSmoothScroll();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 55%"],
  });

  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0.06, 1]);

  return (
    <section
      id="story"
      ref={containerRef}
      aria-labelledby="story-heading"
      className="relative border-b border-[var(--border-hairline)] py-16 lg:min-h-[175vh] lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:sticky lg:top-36 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Word-by-word scroll-illuminated editorial narrative */}
          <div className="min-w-0 lg:col-span-6">
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--accent)]">
                Act II · Story &amp; Discipline
              </p>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                {PROFILE.education.institution}
              </span>
            </div>

            <h2 id="story-heading" className="sr-only">
              Engineering philosophy and creative pillars
            </h2>

            <p className="mt-6 text-[24px] font-medium leading-[1.3] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[30px] lg:text-[34px]">
              {NARRATIVE_WORDS.map((word, index) => (
                <IlluminatedWord
                  key={`${word}-${index}`}
                  word={word}
                  index={index}
                  total={NARRATIVE_WORDS.length}
                  progress={scrollYProgress}
                  reducedMotion={prefersReducedMotion}
                />
              ))}
            </p>

            {/* Minimal chapter progress bar */}
            <div className="mt-8 border-t border-[var(--border-hairline)] pt-5">
              <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
                <span>Scroll to illuminate</span>
                <span>03 core pillars</span>
              </div>
              <div className="mt-2.5 h-px w-full overflow-hidden bg-[var(--border-hairline)]">
                <motion.div
                  aria-hidden="true"
                  style={{ scaleX: prefersReducedMotion ? 1 : progressScaleX }}
                  className="h-full w-full origin-left bg-[var(--accent)] will-change-transform"
                />
              </div>
            </div>
          </div>

          {/* Right: Synchronized 3-pillar visual stage */}
          <div className="min-w-0 space-y-4 lg:col-span-6">
            {CORE_PILLARS.map((pillar, index) => (
              <PillarCard
                key={pillar.index}
                pillar={pillar}
                index={index}
                progress={scrollYProgress}
                reducedMotion={prefersReducedMotion}
                onNavigate={(target) => scrollTo(target)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
