import type { DeviceTierConfig } from "@/types/portfolio";

export interface DeviceCapabilitiesInput {
  prefersReducedMotion: boolean;
  supportsWebGL: boolean;
  supportsWebGL2: boolean;
  hardwareConcurrency: number;
  deviceMemory?: number;
  isCoarsePointer: boolean;
  viewportWidth: number;
}

export function classifyDeviceTier(
  input: DeviceCapabilitiesInput
): DeviceTierConfig {
  if (input.prefersReducedMotion || !input.supportsWebGL) {
    return {
      tier: "fallback",
      dpr: [1, 1],
      particleCount: 0,
      enablePostProcessing: false,
      enableWebGL: false,
      geometryDetail: "low",
      prefersReducedMotion: input.prefersReducedMotion,
    };
  }

  const lowMemory =
    typeof input.deviceMemory === "number" && input.deviceMemory <= 2;
  const lowCores =
    input.hardwareConcurrency > 0 && input.hardwareConcurrency <= 2;
  const compactTouch = input.isCoarsePointer && input.viewportWidth < 900;

  if (!input.supportsWebGL2 || lowMemory || lowCores || compactTouch) {
    return {
      tier: "medium",
      dpr: [1, 1.5],
      particleCount: 350,
      enablePostProcessing: false,
      enableWebGL: true,
      geometryDetail: "medium",
      prefersReducedMotion: false,
    };
  }

  return {
    tier: "high",
    dpr: [1, 2],
    particleCount: 900,
    enablePostProcessing: true,
    enableWebGL: true,
    geometryDetail: "high",
    prefersReducedMotion: false,
  };
}

export function detectDeviceTier(): DeviceTierConfig {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return classifyDeviceTier({
      prefersReducedMotion: false,
      supportsWebGL: true,
      supportsWebGL2: true,
      hardwareConcurrency: 8,
      deviceMemory: 8,
      isCoarsePointer: false,
      viewportWidth: 1440,
    });
  }

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

  let supportsWebGL = false;
  let supportsWebGL2 = false;

  try {
    const probeCanvas = document.createElement("canvas");
    const gl2 = probeCanvas.getContext("webgl2");
    if (gl2) {
      supportsWebGL = true;
      supportsWebGL2 = true;
    } else {
      const gl1 =
        probeCanvas.getContext("webgl") ??
        probeCanvas.getContext("experimental-webgl");
      supportsWebGL = Boolean(gl1);
    }
  } catch {
    supportsWebGL = false;
    supportsWebGL2 = false;
  }

  const nav = navigator as Navigator & { deviceMemory?: number };

  return classifyDeviceTier({
    prefersReducedMotion,
    supportsWebGL,
    supportsWebGL2,
    hardwareConcurrency: navigator.hardwareConcurrency || 4,
    deviceMemory: nav.deviceMemory,
    isCoarsePointer,
    viewportWidth: window.innerWidth,
  });
}
