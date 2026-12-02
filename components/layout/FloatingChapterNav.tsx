"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { EASE_EDITORIAL, SPRING_PILL } from "@/lib/motionConfig";

interface ChapterItem {
  id: string;
  num: string;
  label: string;
  target: string | number;
  observeIds: string[];
}

const CHAPTERS: readonly ChapterItem[] = [
  {
    id: "hero",
    num: "01",
    label: "Hero",
    target: 0,
    observeIds: ["hero"],
  },
  {
    id: "story",
    num: "02",
    label: "Story",
    target: "#story",
    observeIds: ["story"],
  },
  {
    id: "work",
    num: "03",
    label: "Work",
    target: "#work",
    observeIds: ["work"],
  },
  {
    id: "proof",
    num: "04",
    label: "Proof",
    target: "#capabilities",
    observeIds: ["capabilities", "leadership", "credentials", "about"],
  },
  {
    id: "contact",
    num: "05",
    label: "Contact",
    target: "#contact",
    observeIds: ["contact"],
  },
] as const;

export function FloatingChapterNav() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { scrollTo } = useSmoothScroll();
  const [activeChapter, setActiveChapter] = useState<string>("hero");
  const [visible, setVisible] = useState<boolean>(false);

  const isHome = pathname === "/";

  useEffect(() => {
    if (!isHome || typeof window === "undefined") return;

    const sectionToChapter = new Map<string, string>();
    const observedElements: HTMLElement[] = [];

    for (const chapter of CHAPTERS) {
      for (const secId of chapter.observeIds) {
        sectionToChapter.set(secId, chapter.id);
        const el = document.getElementById(secId);
        if (el) observedElements.push(el);
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const mapped = sectionToChapter.get(entry.target.id);
            if (mapped) {
              setActiveChapter(mapped);
            }
          }
        }
      },
      { rootMargin: "-32% 0px -52% 0px", threshold: 0.02 }
    );

    for (const el of observedElements) {
      observer.observe(el);
    }

    const handleScroll = () => {
      const y = window.scrollY;
      setVisible(y > 240);
      if (y < 180) {
        setActiveChapter("hero");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isHome]);

  if (!isHome) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          key="floating-chapter-nav"
          aria-label="Chapter quick navigation"
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.28,
            ease: EASE_EDITORIAL,
          }}
          className="no-print fixed bottom-4 left-1/2 z-40 max-w-[calc(100vw-1.5rem)] -translate-x-1/2 md:bottom-auto md:top-[74px]"
        >
          <div className="flex items-center gap-0.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)]/85 p-1 shadow-[var(--shadow-floating)] backdrop-blur-md">
            {CHAPTERS.map((chapter) => {
              const isActive = activeChapter === chapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => scrollTo(chapter.target)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors duration-150 sm:px-3.5 ${
                    isActive
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="chapter-active-pill"
                      transition={
                        prefersReducedMotion ? { duration: 0 } : SPRING_PILL
                      }
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-full border border-[var(--accent)]/40 bg-[var(--bg-raised)]"
                    />
                  )}
                  <span
                    className={`hidden font-mono text-[10px] tabular-nums sm:inline ${
                      isActive
                        ? "text-[var(--accent)]"
                        : "text-[var(--text-muted)]"
                    }`}
                  >
                    {chapter.num}
                  </span>
                  <span className="whitespace-nowrap">{chapter.label}</span>
                </button>
              );
            })}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
