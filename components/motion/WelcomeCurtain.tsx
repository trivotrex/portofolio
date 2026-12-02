"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AcousticMonogram } from "@/components/brand/AcousticMonogram";
import { PROFILE } from "@/data/profile";
import {
  EASE_CURTAIN,
  EASE_EDITORIAL,
  WELCOME_CONFIG,
} from "@/lib/motionConfig";

export type WelcomeStage = "idle" | "playing" | "exiting" | "done";

interface WelcomeContextValue {
  stage: WelcomeStage;
  isRevealed: boolean;
  shouldAnimateHeroScale: boolean;
  skipIntro: () => void;
}

const WelcomeContext = createContext<WelcomeContextValue>({
  stage: "done",
  isRevealed: true,
  shouldAnimateHeroScale: false,
  skipIntro: () => {},
});

export function useWelcomeState() {
  return useContext(WelcomeContext);
}

export function WelcomeProvider({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [stage, setStage] = useState<WelcomeStage>("idle");
  const [hadOverture, setHadOverture] = useState(false);

  const markSeen = useCallback(() => {
    try {
      window.sessionStorage.setItem(WELCOME_CONFIG.sessionKey, "1");
    } catch {
      // Ignore storage access errors (private browsing / restricted storage)
    }
  }, []);

  const beginExit = useCallback(() => {
    markSeen();
    setStage((prev) => (prev === "playing" ? "exiting" : prev));
  }, [markSeen]);

  const finishExit = useCallback(() => {
    markSeen();
    setStage("done");
  }, [markSeen]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (prefersReducedMotion) {
      setStage("done");
      return;
    }

    let alreadySeen = false;
    try {
      alreadySeen =
        window.sessionStorage.getItem(WELCOME_CONFIG.sessionKey) === "1";
    } catch {
      alreadySeen = false;
    }

    if (alreadySeen) {
      setStage("done");
      return;
    }

    setHadOverture(true);
    setStage("playing");
  }, [prefersReducedMotion]);

  const value = useMemo<WelcomeContextValue>(
    () => ({
      stage,
      isRevealed: stage === "exiting" || stage === "done",
      shouldAnimateHeroScale:
        hadOverture && (stage === "playing" || stage === "exiting"),
      skipIntro: beginExit,
    }),
    [stage, hadOverture, beginExit]
  );

  return (
    <WelcomeContext.Provider value={value}>
      <WelcomeCurtain
        stage={stage}
        onCompleteCounter={beginExit}
        onSkip={beginExit}
        onExitComplete={finishExit}
      />
      {children}
    </WelcomeContext.Provider>
  );
}

interface WelcomeCurtainProps {
  stage: WelcomeStage;
  onCompleteCounter: () => void;
  onSkip: () => void;
  onExitComplete: () => void;
}

export function WelcomeCurtain({
  stage,
  onCompleteCounter,
  onSkip,
  onExitComplete,
}: WelcomeCurtainProps) {
  const [progress, setProgress] = useState(0);
  const completedRef = useRef(false);

  const isVisible = stage === "playing";

  // Counter animation (00 -> 100) using requestAnimationFrame
  useEffect(() => {
    if (stage !== "playing") return;

    completedRef.current = false;
    let rafId = 0;
    let holdTimer: number | null = null;
    const startTime = performance.now();
    const duration = WELCOME_CONFIG.counterDurationMs;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const linear = Math.min(1, elapsed / duration);
      // Smooth ease-out-cubic curve for natural editorial pacing
      const eased = 1 - Math.pow(1 - linear, 3);
      const nextVal = Math.min(100, Math.round(eased * 100));
      setProgress(nextVal);

      if (linear < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else if (!completedRef.current) {
        completedRef.current = true;
        holdTimer = window.setTimeout(() => {
          onCompleteCounter();
        }, WELCOME_CONFIG.holdAtCompleteMs);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (holdTimer !== null) {
        window.clearTimeout(holdTimer);
      }
    };
  }, [stage, onCompleteCounter]);

  // Escape key skip + temporary scroll lock while curtain covers viewport
  useEffect(() => {
    if (stage !== "playing") return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onSkip();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [stage, onSkip]);

  const formattedCount = String(progress).padStart(2, "0");

  return (
    <AnimatePresence onExitComplete={onExitComplete}>
      {isVisible && (
        <motion.div
          key="welcome-curtain"
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio introduction"
          onClick={onSkip}
          initial={{ clipPath: "inset(0% 0% 0% 0% round 0px)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0% round 0px)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0% round 0px 0px 36px 36px)",
            transition: {
              duration: WELCOME_CONFIG.curtainExitDuration,
              ease: EASE_CURTAIN,
            },
          }}
          className="no-print fixed inset-0 z-[100] flex cursor-pointer select-none flex-col justify-between bg-[var(--bg-deep)] px-6 py-8 text-[var(--text-primary)] will-change-[clip-path] sm:px-10 sm:py-10"
        >
          {/* Top bar: monogram + skip hint */}
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
              className="inline-flex items-center gap-3"
            >
              <AcousticMonogram className="h-7 w-7 shrink-0 text-[var(--text-primary)]" />
              <span className="font-mono text-[12px] tracking-[0.04em] text-[var(--text-secondary)]">
                {PROFILE.handle}
              </span>
            </motion.div>

            <motion.button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onSkip();
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.12, ease: EASE_EDITORIAL }}
              className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-card)]/70 px-3 py-1.5 font-mono text-[11px] text-[var(--text-muted)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              Skip · Esc
            </motion.button>
          </div>

          {/* Centerpiece: Masked kinetic reveal of name & discipline */}
          <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-center">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.48,
                  delay: 0.04,
                  ease: EASE_EDITORIAL,
                }}
                className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--accent)]"
              >
                Overture · Portfolio 2026
              </motion.p>
            </div>

            <div className="mt-3 overflow-hidden">
              <motion.h2
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 0.58,
                  delay: 0.1,
                  ease: EASE_EDITORIAL,
                }}
                className="text-[36px] font-medium leading-[1.02] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[56px] lg:text-[72px]"
              >
                {PROFILE.name}
              </motion.h2>
            </div>

            <div className="mt-3 overflow-hidden">
              <motion.p
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.5,
                  delay: 0.18,
                  ease: EASE_EDITORIAL,
                }}
                className="text-[15px] text-[var(--text-secondary)] sm:text-[18px]"
              >
                Data Science · Full-Stack Engineering · Acoustic Craft
              </motion.p>
            </div>
          </div>

          {/* Bottom hairline progress bar + 00 -> 100 counter */}
          <div className="mx-auto w-full max-w-6xl">
            <div className="flex items-end justify-between gap-4 pb-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                Click anywhere to enter
              </span>
              <span
                aria-live="off"
                className="font-mono text-[32px] font-medium leading-none tabular-nums tracking-[-0.03em] text-[var(--text-primary)] sm:text-[44px]"
              >
                {formattedCount}
              </span>
            </div>

            <div className="relative h-px w-full overflow-hidden bg-[var(--border-hairline)]">
              <div
                aria-hidden="true"
                style={{
                  transform: `scaleX(${progress / 100})`,
                }}
                className="h-full w-full origin-left bg-[var(--accent)] will-change-transform"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
