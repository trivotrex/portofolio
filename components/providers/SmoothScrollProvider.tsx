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
import { usePathname } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import { LENIS_CONFIG } from "@/lib/motionConfig";

interface ScrollToOptions {
  offset?: number;
  immediate?: boolean;
}

interface SmoothScrollContextValue {
  scrollTo: (
    target: string | number | HTMLElement,
    options?: ScrollToOptions
  ) => void;
  isLenisActive: boolean;
  stop: () => void;
  start: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
  isLenisActive: false,
  stop: () => {},
  start: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

function isTouchPrimaryDevice(): boolean {
  if (typeof window === "undefined") return false;
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const hasTouchPoints =
    "ontouchstart" in window && navigator.maxTouchPoints > 0;
  return coarsePointer || hasTouchPoints;
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const lenisRef = useRef<Lenis | null>(null);
  const [isLenisActive, setIsLenisActive] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Disable Lenis on touch devices, reduced-motion, or printable resume route
    const shouldDisable =
      prefersReducedMotion ||
      pathname === "/resume" ||
      isTouchPrimaryDevice();

    if (shouldDisable) {
      setIsLenisActive(false);
      document.documentElement.classList.remove("lenis", "lenis-smooth");
      return;
    }

    const lenis = new Lenis({
      lerp: LENIS_CONFIG.lerp,
      duration: LENIS_CONFIG.duration,
      wheelMultiplier: LENIS_CONFIG.wheelMultiplier,
      smoothWheel: LENIS_CONFIG.smoothWheel,
      autoRaf: false,
    });

    lenisRef.current = lenis;
    setIsLenisActive(true);
    document.documentElement.classList.add("lenis", "lenis-smooth");

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      setIsLenisActive(false);
      document.documentElement.classList.remove("lenis", "lenis-smooth");
    };
  }, [pathname, prefersReducedMotion]);

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, options?: ScrollToOptions) => {
      const offset = options?.offset ?? -72;
      const immediate = options?.immediate ?? prefersReducedMotion;

      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, {
          offset: typeof target === "number" ? 0 : offset,
          immediate,
        });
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
    [prefersReducedMotion]
  );

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  const value = useMemo(
    () => ({ scrollTo, isLenisActive, stop, start }),
    [scrollTo, isLenisActive, stop, start]
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
