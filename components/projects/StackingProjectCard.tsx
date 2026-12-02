"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import type { ProjectItem } from "@/types/portfolio";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { STACK_CARD_MOTION } from "@/lib/motionConfig";

interface StackingProjectCardProps {
  project: ProjectItem;
  index: number;
  total: number;
  onOpenCaseStudy: (slug: string) => void;
}

export function StackingProjectCard({
  project,
  index,
  total,
  onOpenCaseStudy,
}: StackingProjectCardProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const isLast = index === total - 1;
  const enableStacking = isDesktop && !prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end start"],
  });

  // Scale down smoothly to 0.95 as the next card enters over this one
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    enableStacking && !isLast ? [1, STACK_CARD_MOTION.minScale] : [1, 1]
  );

  // Subtle GPU-composited dimming scrim as the card recedes behind the next
  const dimOpacity = useTransform(
    scrollYProgress,
    [0, 1],
    enableStacking && !isLast ? [0, STACK_CARD_MOTION.maxDimOpacity] : [0, 0]
  );

  const stickyTopPx =
    STACK_CARD_MOTION.stickyTopBasePx + index * STACK_CARD_MOTION.stickyTopStepPx;

  return (
    <div
      ref={wrapperRef}
      style={
        enableStacking
          ? {
              position: "sticky",
              top: `${stickyTopPx}px`,
              zIndex: index + 1,
            }
          : undefined
      }
      className={enableStacking && !isLast ? "pb-8" : ""}
    >
      <motion.div
        style={{ scale }}
        className="relative origin-top rounded-[16px] will-change-transform"
      >
        <ProjectCard
          project={project}
          layout="wide"
          onOpenCaseStudy={onOpenCaseStudy}
        />

        {/* Composited dimming overlay when receding */}
        {enableStacking && !isLast && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: dimOpacity }}
            className="pointer-events-none absolute inset-0 rounded-[16px] bg-[var(--bg-deep)] will-change-[opacity]"
          />
        )}
      </motion.div>
    </div>
  );
}
