"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, FileText, Mail } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { PROFILE } from "@/data/profile";
import { useTheme } from "@/components/providers/ThemeProvider";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import Magnet from "@/components/reactbits/Magnet";
import DecryptedText from "@/components/reactbits/DecryptedText";
import { EASE_EDITORIAL, FINALE_MOTION } from "@/lib/motionConfig";

const FINALE_LINES = ["Let's build something", "thoughtful together."] as const;

export function ContactFooter() {
  const { theme } = useTheme();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const footerRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const headingInView = useInView(headingRef, { once: true, amount: "some" });

  // Scroll-linked smooth theme contrast stage reveal (opacity-only, 60fps safe)
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "start 38%"],
  });

  const stageOpacity = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [0, 1]
  );

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, FINALE_MOTION.toastDurationMs);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative overflow-hidden pb-28 pt-20 sm:pt-28 md:pb-32"
    >
      {/* Composited Finale Stage Contrast Transition (GPU opacity-only) */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: stageOpacity }}
        className="pointer-events-none absolute inset-0 bg-[var(--bg-deep)] will-change-[opacity]"
      />
      <motion.div
        aria-hidden="true"
        style={{ opacity: stageOpacity }}
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/60 to-transparent will-change-[opacity]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <SpotlightCard
          spotlightColor={
            theme === "dark"
              ? "rgba(212, 155, 84, 0.16)"
              : "rgba(154, 99, 31, 0.11)"
          }
          intensity={0.75}
          spotlightSize={480}
          borderGlow={0.4}
          theme={theme}
          className="!rounded-[20px] !border !border-[var(--border-strong)] !bg-[var(--bg-card)]/95 !p-7 sm:!p-12"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 lg:col-span-7">
              <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--accent)]">
                <DecryptedText
                  text="Act IV · Contact Finale"
                  animateOn="view"
                  sequential
                  speed={14}
                  maxIterations={3}
                  characters="0123456789ABCDEF·/"
                />
              </p>

              {/* Oversized kinetic masked display CTA */}
              <h2
                ref={headingRef}
                aria-label="Let's build something thoughtful together."
                className="mt-4 text-[34px] font-medium leading-[1.04] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[48px] lg:text-[58px]"
              >
                {FINALE_LINES.map((line, index) => (
                  <span key={line} className="block overflow-hidden pb-[0.05em]">
                    <motion.span
                      className="block will-change-transform"
                      initial={
                        prefersReducedMotion ? false : { y: "108%" }
                      }
                      animate={{
                        y:
                          headingInView || prefersReducedMotion
                            ? "0%"
                            : "108%",
                      }}
                      transition={{
                        duration: prefersReducedMotion
                          ? 0
                          : FINALE_MOTION.lineDuration,
                        delay: prefersReducedMotion
                          ? 0
                          : index * FINALE_MOTION.lineStagger,
                        ease: EASE_EDITORIAL,
                      }}
                    >
                      {index === 1 ? (
                        <span className="text-[var(--accent)]">{line}</span>
                      ) : (
                        line
                      )}
                    </motion.span>
                  </span>
                ))}
              </h2>

              <p className="mt-5 max-w-xl text-[15px] leading-[1.65] text-[var(--text-secondary)] sm:text-[16px]">
                Open to software engineering internships, data science
                collaborations, and product builds. Reach out directly by email
                or explore my repositories and resume.
              </p>

              {/* Magnetic hover action buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Magnet
                  padding={48}
                  magnetStrength={5}
                  maxOffset={10}
                  disabled={prefersReducedMotion}
                >
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex h-12 items-center gap-2.5 rounded-[10px] bg-[var(--text-primary)] px-6 text-[14px] font-medium text-[var(--bg-page)] shadow-[var(--highlight-top)] transition-colors duration-150 hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                  >
                    {copied ? (
                      <>
                        <Check size={16} strokeWidth={1.75} />
                        <span>Email copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={16} strokeWidth={1.5} />
                        <span>Copy {PROFILE.email}</span>
                      </>
                    )}
                  </button>
                </Magnet>

                <Magnet
                  padding={40}
                  magnetStrength={6}
                  maxOffset={8}
                  disabled={prefersReducedMotion}
                >
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex h-12 items-center gap-2 rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-raised)] px-5 text-[14px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)]"
                  >
                    <Mail size={16} strokeWidth={1.5} />
                    <span>Open mail app</span>
                  </a>
                </Magnet>
              </div>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[52px] items-center justify-between rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-deep)] px-4 py-3 text-[14px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>GitHub</span>
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </a>

              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[52px] items-center justify-between rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-deep)] px-4 py-3 text-[14px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </a>

              <a
                href={PROFILE.links.piano}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[52px] items-center justify-between rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-deep)] px-4 py-3 text-[14px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>Piano (trivmuse)</span>
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </a>

              <Link
                href="/resume"
                className="flex min-h-[52px] items-center justify-between rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-deep)] px-4 py-3 text-[14px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>Resume / CV</span>
                <FileText size={16} strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </SpotlightCard>

        {/* Minimal footer bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-hairline)] pt-6 font-mono text-[12px] text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>
            © 2026 {PROFILE.name} · {PROFILE.handle}
          </p>
          <p>Built with Next.js, TypeScript, Tailwind CSS &amp; Framer Motion</p>
        </div>
      </div>

      {/* Accessible Floating Toast Feedback for Copy Email */}
      <div
        role="status"
        aria-live="polite"
        className="no-print pointer-events-none fixed bottom-20 left-1/2 z-[90] -translate-x-1/2 md:bottom-8"
      >
        <AnimatePresence>
          {copied && (
            <motion.div
              key="copy-email-toast"
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--accent)]/50 bg-[var(--bg-card)]/95 px-4 py-2.5 text-[13px] font-medium text-[var(--text-primary)] shadow-[var(--shadow-floating)] backdrop-blur-md"
            >
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--positive)]/15 text-[var(--positive)]">
                <Check size={13} strokeWidth={2} />
              </span>
              <span>Copied {PROFILE.email}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </footer>
  );
}
