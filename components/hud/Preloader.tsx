"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import {
  markPreloaderComplete,
  scrollTelemetry,
  subscribeSceneReady,
} from "@/lib/scroll";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { SITE_COPY } from "@/data/projects";

interface PreloaderProps {
  enableWebGL: boolean;
  prefersReducedMotion: boolean;
}

export function Preloader({
  enableWebGL,
  prefersReducedMotion,
}: PreloaderProps) {
  const { start } = useSmoothScroll();
  const [visible, setVisible] = useState(!prefersReducedMotion);
  const [statusLabel, setStatusLabel] = useState("INIT // TELEMETRY");

  const overlayRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) {
      markPreloaderComplete();
      start();
      setVisible(false);
      return;
    }

    let fontsDone = false;
    let sceneDone = !enableWebGL || scrollTelemetry.sceneReady;
    let managerRatio = 1;
    let finished = false;
    let rafId = 0;
    let completeTimerId = 0;

    const progressObj = { value: 0 };
    const startedAt = performance.now();

    void document.fonts.ready.then(() => {
      fontsDone = true;
      if (!finished) setStatusLabel("FONTS // LOCKED");
    });

    const prevOnProgress = THREE.DefaultLoadingManager.onProgress;
    THREE.DefaultLoadingManager.onProgress = (_url, loaded, total) => {
      managerRatio = total > 0 ? loaded / total : 1;
    };

    const unsubScene = subscribeSceneReady(() => {
      sceneDone = true;
      if (!finished) setStatusLabel("WEBGL // SHADERS_COMPILED");
    });

    const completePreloader = () => {
      if (finished) return;
      finished = true;
      setStatusLabel("SPLINE // READY");
      markPreloaderComplete();
      start();

      if (!overlayRef.current) {
        setVisible(false);
        return;
      }

      gsap.to(overlayRef.current, {
        clipPath: "inset(0 0 100% 0)",
        opacity: 0,
        duration: 0.55,
        ease: "power3.inOut",
        onComplete: () => {
          setVisible(false);
        },
      });
    };

    const hardFailsafeId = window.setTimeout(completePreloader, 2800);

    const tick = () => {
      if (finished) return;
      const elapsed = performance.now() - startedAt;
      const minTimeline = Math.min(1, elapsed / 720);
      const assetFactor =
        (fontsDone ? 0.35 : 0.12) +
        managerRatio * 0.25 +
        (sceneDone ? 0.4 : 0.12);

      const target =
        elapsed > 2100 ? 100 : Math.min(100, minTimeline * assetFactor * 100);

      progressObj.value += (target - progressObj.value) * 0.18;
      const displayInt = Math.min(100, Math.round(progressObj.value));

      if (counterRef.current) {
        counterRef.current.textContent = `${String(displayInt).padStart(3, "0")}%`;
      }
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${displayInt / 100})`;
      }

      if (
        (fontsDone && sceneDone && minTimeline >= 1 && displayInt >= 99) ||
        elapsed > 2250
      ) {
        if (counterRef.current) counterRef.current.textContent = "100%";
        if (barRef.current) barRef.current.style.transform = "scaleX(1)";
        completeTimerId = window.setTimeout(completePreloader, 90);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(completeTimerId);
      window.clearTimeout(hardFailsafeId);
      unsubScene();
      THREE.DefaultLoadingManager.onProgress = prevOnProgress;
    };
  }, [enableWebGL, prefersReducedMotion, start]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      style={{ clipPath: "inset(0 0 0% 0)" }}
      aria-live="polite"
      aria-label="Loading spatial portfolio"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--bg-canvas)] p-6 text-[var(--ink-primary)] sm:p-10"
    >
      {/* Top registration rail */}
      <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.14em] text-[var(--ink-telemetry)]">
        <span>{SITE_COPY.brandMark}</span>
        <span>BOOT_SEQUENCE // 60FPS</span>
      </div>

      {/* Center wireframe progress bar & counter */}
      <div className="mx-auto w-full max-w-md">
        <div className="flex items-baseline justify-between font-mono">
          <span className="text-[11px] tracking-[0.14em] text-[var(--ink-telemetry)]">
            {statusLabel}
          </span>
          <span
            ref={counterRef}
            className="tabular-nums text-[32px] font-medium tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[40px]"
          >
            000%
          </span>
        </div>

        <div className="mt-4 h-[10px] w-full border border-[var(--hairline-strong)] p-[2px]">
          <div
            ref={barRef}
            style={{ transform: "scaleX(0)", transformOrigin: "left center" }}
            className="h-full w-full bg-[var(--ink-primary)]"
          />
        </div>

        <div className="mt-3 flex justify-between font-mono text-[10px] tracking-[0.12em] text-[var(--ink-telemetry)]">
          <span>SPLINE: CATMULL-ROM</span>
          <span>RENDER: {enableWebGL ? "WEBGL2" : "STATIC_2D"}</span>
        </div>
      </div>

      {/* Bottom corner ticks */}
      <div className="flex items-center justify-between font-mono text-[11px] text-[var(--ink-telemetry)]">
        <span>+</span>
        <span>SURABAYA // ID</span>
        <span>+</span>
      </div>
    </div>
  );
}
