"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  clamp01,
  scrollTelemetry,
  setScrollProgress,
} from "@/lib/scroll";
import { audioEngine } from "@/lib/audio";

gsap.registerPlugin(ScrollTrigger);

let lenisActiveSnapshot = false;
const lenisActiveListeners = new Set<() => void>();

function setLenisActiveFlag(next: boolean): void {
  if (lenisActiveSnapshot === next) return;
  lenisActiveSnapshot = next;
  lenisActiveListeners.forEach((listener) => listener());
}

function subscribeLenisActive(listener: () => void): () => void {
  lenisActiveListeners.add(listener);
  return () => {
    lenisActiveListeners.delete(listener);
  };
}

interface ScrollToOptions {
  offset?: number;
  immediate?: boolean;
}

interface SmoothScrollContextValue {
  scrollTo: (
    target: string | number | HTMLElement,
    options?: ScrollToOptions
  ) => void;
  scrollToProgress: (progress: number, immediate?: boolean) => void;
  isLenisActive: boolean;
  stop: () => void;
  start: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
  scrollToProgress: () => {},
  isLenisActive: false,
  stop: () => {},
  start: () => {},
});

export function useSmoothScroll(): SmoothScrollContextValue {
  return useContext(SmoothScrollContext);
}

function isTouchOrReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const touch = "ontouchstart" in window && navigator.maxTouchPoints > 0;
  return reduced || coarse || touch;
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const isLenisActive = useSyncExternalStore(
    subscribeLenisActive,
    () => lenisActiveSnapshot,
    () => false
  );

  // Global mouse telemetry (mutates mutable store only — zero React re-renders)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handlePointerMove = (event: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      scrollTelemetry.mousePxX = Math.round(event.clientX);
      scrollTelemetry.mousePxY = Math.round(event.clientY);
      scrollTelemetry.mouseNdcX = (event.clientX / w) * 2 - 1;
      scrollTelemetry.mouseNdcY = -(event.clientY / h) * 2 + 1;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const disableLenis = pathname === "/resume" || isTouchOrReducedMotion();

    if (disableLenis) {
      setLenisActiveFlag(false);
      document.documentElement.classList.remove("lenis", "lenis-smooth");

      const handleNativeScroll = () => {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const p = docHeight > 0 ? window.scrollY / docHeight : 0;
        const prevChapter = scrollTelemetry.chapterIndex;
        const nextChapter = setScrollProgress(p, 0);
        if (nextChapter !== prevChapter) {
          audioEngine.playTransitionSweep(nextChapter > prevChapter ? 1 : -1);
        }
        ScrollTrigger.update();
      };

      handleNativeScroll();
      window.addEventListener("scroll", handleNativeScroll, { passive: true });
      return () => {
        window.removeEventListener("scroll", handleNativeScroll);
      };
    }

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.95,
      smoothWheel: true,
      autoRaf: false,
    });

    lenisRef.current = lenis;
    setLenisActiveFlag(true);
    document.documentElement.classList.add("lenis", "lenis-smooth");

    // Lock scroll initially on homepage until Preloader unlocks
    if (pathname === "/" && !scrollTelemetry.preloaderComplete) {
      lenis.stop();
    }

    const handleLenisScroll = (instance: Lenis) => {
      const prevChapter = scrollTelemetry.chapterIndex;
      const nextChapter = setScrollProgress(
        instance.progress,
        instance.velocity
      );
      if (nextChapter !== prevChapter) {
        audioEngine.playTransitionSweep(nextChapter > prevChapter ? 1 : -1);
      }
      ScrollTrigger.update();
    };

    lenis.on("scroll", handleLenisScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.off("scroll", handleLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
      setLenisActiveFlag(false);
      document.documentElement.classList.remove("lenis", "lenis-smooth");
    };
  }, [pathname]);

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, options?: ScrollToOptions) => {
      const offset = options?.offset ?? 0;
      const immediate = options?.immediate ?? false;

      if (lenisRef.current) {
        const cubicOut = (t: number) => 1 - Math.pow(1 - t, 3);
        if (typeof target === "number") {
          lenisRef.current.scrollTo(target, {
            duration: 0.75,
            easing: cubicOut,
            immediate,
          });
          return;
        }
        const el =
          typeof target === "string"
            ? (document.querySelector(target) as HTMLElement | null)
            : target;
        if (el) {
          const targetPx = Math.max(
            0,
            el.getBoundingClientRect().top + window.scrollY + offset
          );
          lenisRef.current.scrollTo(targetPx, {
            duration: 0.75,
            easing: cubicOut,
            immediate,
          });
        }
        return;
      }

      if (typeof target === "number") {
        window.scrollTo({
          top: target,
          behavior: immediate ? "auto" : "smooth",
        });
        return;
      }

      const element =
        typeof target === "string"
          ? (document.querySelector(target) as HTMLElement | null)
          : target;

      if (element) {
        const top =
          element.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({
          top: Math.max(0, top),
          behavior: immediate ? "auto" : "smooth",
        });
      }
    },
    []
  );

  const scrollToProgress = useCallback(
    (progress: number, immediate = false) => {
      if (typeof window === "undefined") return;
      const clamped = clamp01(progress);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const targetPx = Math.max(0, docHeight * clamped);
      scrollTo(targetPx, { immediate });
    },
    [scrollTo]
  );

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  const value = useMemo(
    () => ({ scrollTo, scrollToProgress, isLenisActive, stop, start }),
    [scrollTo, scrollToProgress, isLenisActive, stop, start]
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
