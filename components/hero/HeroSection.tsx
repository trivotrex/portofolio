"use client";

import { useEffect, useRef } from "react";
import { ArrowDownRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import type { ProjectItem } from "@/types/portfolio";
import { FlagshipDeck } from "@/components/hero/FlagshipDeck";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useWelcomeState } from "@/components/motion/WelcomeCurtain";
import Threads from "@/components/reactbits/Threads";
import Magnet from "@/components/reactbits/Magnet";
import CountUp from "@/components/reactbits/CountUp";
import {
  EASE_EDITORIAL,
  HERO_MOTION,
  WELCOME_CONFIG,
} from "@/lib/motionConfig";

interface HeroSectionProps {
  featuredProjects: ProjectItem[];
  onInspectProject: (slug: string) => void;
}

const HEADLINE_LINES = [
  "Building data-driven",
  "software and",
  "tactile interfaces",
] as const;

export function HeroSection({
  featuredProjects,
  onInspectProject,
}: HeroSectionProps) {
  const { theme } = useTheme();
  const { scrollTo } = useSmoothScroll();
  const { stage, isRevealed, shouldAnimateHeroScale } = useWelcomeState();
  const prefersReducedMotion = useReducedMotion() ?? false;

  const sectionRef = useRef<HTMLElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  // Scroll-linked gentle downward parallax (transform + opacity only)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, HERO_MOTION.parallaxDistancePx]
  );
  const heroOpacity = useTransform(
    scrollYProgress,
    [0, 0.85, 1],
    prefersReducedMotion ? [1, 1, 1] : [1, 0.94, 0.72]
  );

  // Lightweight rAF-throttled mouse-reactive ambient gradient spotlight
  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const sectionEl = sectionRef.current;
    const glowEl = glowRef.current;
    if (!sectionEl || !glowEl) return;

    let rafId = 0;
    let targetX = 50;
    let targetY = 38;
    let currentX = 50;
    let currentY = 38;
    let running = false;

    const updateGlow = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      glowEl.style.transform = `translate3d(${(currentX - 50) * 0.35}%, ${(currentY - 38) * 0.35}%, 0)`;

      if (
        Math.abs(targetX - currentX) > 0.15 ||
        Math.abs(targetY - currentY) > 0.15
      ) {
        rafId = window.requestAnimationFrame(updateGlow);
      } else {
        running = false;
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = sectionEl.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetX = ((event.clientX - rect.left) / rect.width) * 100;
      targetY = ((event.clientY - rect.top) / rect.height) * 100;
      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(updateGlow);
      }
    };

    sectionEl.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    return () => {
      sectionEl.removeEventListener("pointermove", handlePointerMove);
      window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  const heroScaleTarget =
    !prefersReducedMotion && stage === "playing"
      ? WELCOME_CONFIG.heroInitialScale
      : 1;

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative overflow-hidden border-b border-[var(--border-hairline)]"
    >
      {/* Subtle architectural hairline grid */}
      <div
        aria-hidden="true"
        className="hero-ambient-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_85%_75%_at_50%_40%,black_25%,transparent_90%)]"
      />

      {/* Mouse-reactive ambient brass gradient (GPU transform only) */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[20%] will-change-transform"
        style={{
          background:
            theme === "dark"
              ? "radial-gradient(circle 480px at 50% 42%, rgba(212, 155, 84, 0.13), transparent 72%)"
              : "radial-gradient(circle 480px at 50% 42%, rgba(154, 99, 31, 0.09), transparent 72%)",
        }}
      />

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
          opacity={theme === "dark" ? 0.22 : 0.13}
          enableMouseInteraction={!prefersReducedMotion}
          paused={prefersReducedMotion}
        />
      </div>

      {/* Hero content wrapper: scales 1.04 -> 1.0 on curtain lift + subtle scroll parallax */}
      <motion.div
        style={{ y: parallaxY, opacity: heroOpacity }}
        className="relative z-10 will-change-transform"
      >
        <motion.div
          initial={false}
          animate={{ scale: heroScaleTarget }}
          transition={
            shouldAnimateHeroScale && !prefersReducedMotion
              ? {
                  duration: WELCOME_CONFIG.heroScaleDuration,
                  ease: EASE_EDITORIAL,
                }
              : { duration: 0 }
          }
          className="mx-auto grid max-w-6xl origin-top grid-cols-1 items-center gap-12 px-6 py-12 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24"
        >
          {/* Left identity & CTA column */}
          <div className="min-w-0 lg:col-span-5">
            <motion.div
              initial={false}
              animate={{
                opacity: isRevealed ? 1 : 0,
                y: isRevealed ? 0 : 10,
              }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.45,
                ease: EASE_EDITORIAL,
              }}
              className="flex items-start gap-2 font-mono text-[12px] leading-[1.45] text-[var(--text-secondary)]"
            >
              <span
                aria-hidden="true"
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--positive)]"
              />
              <span>
                {PROFILE.location} · {PROFILE.availability}
              </span>
            </motion.div>

            {/* Staggered masked line-by-line typography reveal (transform-only 60fps) */}
            <h1
              aria-label={PROFILE.headline}
              className="mt-5 text-[36px] font-medium leading-[1.04] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[48px] lg:text-[56px]"
            >
              {HEADLINE_LINES.map((line, index) => (
                <span key={line} className="block overflow-hidden pb-[0.06em]">
                  <motion.span
                    className="block will-change-transform"
                    initial={false}
                    animate={{
                      y: isRevealed || prefersReducedMotion ? "0%" : "108%",
                    }}
                    transition={{
                      duration: prefersReducedMotion
                        ? 0
                        : HERO_MOTION.lineDuration,
                      delay: prefersReducedMotion
                        ? 0
                        : index * HERO_MOTION.lineStagger,
                      ease: EASE_EDITORIAL,
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={false}
              animate={{
                opacity: isRevealed || prefersReducedMotion ? 1 : 0,
                y: isRevealed || prefersReducedMotion ? 0 : 14,
              }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.52,
                delay: prefersReducedMotion ? 0 : HERO_MOTION.contentDelay,
                ease: EASE_EDITORIAL,
              }}
              className="mt-6 max-w-[34rem] text-[16px] leading-[1.6] text-[var(--text-secondary)] sm:text-[18px]"
            >
              {PROFILE.subhead}
            </motion.p>

            {/* Immediately clickable CTA pair */}
            <motion.div
              initial={false}
              animate={{
                opacity: isRevealed || prefersReducedMotion ? 1 : 0,
                y: isRevealed || prefersReducedMotion ? 0 : 14,
              }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.52,
                delay: prefersReducedMotion
                  ? 0
                  : HERO_MOTION.contentDelay + 0.08,
                ease: EASE_EDITORIAL,
              }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Magnet
                padding={48}
                magnetStrength={6}
                maxOffset={10}
                disabled={prefersReducedMotion}
              >
                <a
                  href="#work"
                  onClick={(event) => {
                    event.preventDefault();
                    scrollTo("#work");
                  }}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] bg-[var(--text-primary)] px-5 text-[14px] font-medium text-[var(--bg-page)] shadow-[var(--highlight-top)] transition-colors duration-150 hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                >
                  <span>Explore Work</span>
                  <ArrowDownRight size={16} strokeWidth={1.5} />
                </a>
              </Magnet>

              <a
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  scrollTo("#contact");
                }}
                className="inline-flex h-12 items-center justify-center rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-raised)] px-5 text-[14px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)]"
              >
                Contact me
              </a>
            </motion.div>

            {/* Compact tabular proof metrics */}
            <motion.dl
              initial={false}
              animate={{
                opacity: isRevealed || prefersReducedMotion ? 1 : 0,
                y: isRevealed || prefersReducedMotion ? 0 : 12,
              }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.5,
                delay: prefersReducedMotion
                  ? 0
                  : HERO_MOTION.contentDelay + 0.14,
                ease: EASE_EDITORIAL,
              }}
              className="mt-10 grid grid-cols-3 gap-4 border-t border-[var(--border-hairline)] pt-6"
            >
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
            </motion.dl>
          </div>

          {/* Right interactive flagship preview deck */}
          <motion.div
            initial={false}
            animate={{
              opacity: isRevealed || prefersReducedMotion ? 1 : 0,
              y: isRevealed || prefersReducedMotion ? 0 : 18,
            }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.58,
              delay: prefersReducedMotion ? 0 : 0.12,
              ease: EASE_EDITORIAL,
            }}
            className="min-w-0 lg:col-span-7"
          >
            <FlagshipDeck
              projects={featuredProjects}
              onInspect={onInspectProject}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
