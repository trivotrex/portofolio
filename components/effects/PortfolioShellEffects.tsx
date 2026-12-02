"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import ClickSpark from "@/components/reactbits/ClickSpark";
import { useTheme } from "@/components/providers/ThemeProvider";
import { FloatingChapterNav } from "@/components/layout/FloatingChapterNav";
import { SPRING_PROGRESS } from "@/lib/motionConfig";

export function PortfolioShellEffects({
  children,
}: {
  children: React.ReactNode;
}) {
  const { theme } = useTheme();
  const prefersReducedMotion = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, SPRING_PROGRESS);

  return (
    <ClickSpark
      sparkColor={theme === "dark" ? "#d49b54" : "#9a631f"}
      sparkSize={10}
      sparkRadius={18}
      sparkCount={8}
      sparkWidth={1.5}
      duration={360}
      disabled={prefersReducedMotion}
    >
      {/* Top 2px Reading Progress Hairline synced to page scroll */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: prefersReducedMotion ? scrollYProgress : scaleX }}
        className="no-print pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[var(--accent)] will-change-transform"
      />

      {children}

      {/* Floating Glassmorphic Escape-Hatch Chapter Nav (top desktop, bottom mobile) */}
      <FloatingChapterNav />
    </ClickSpark>
  );
}
