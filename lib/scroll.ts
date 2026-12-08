import * as THREE from "three";
import { CHAPTERS, FLAGSHIP_PROJECTS } from "@/data/projects";

export const CAMERA_POSITION_POINTS: readonly (readonly [
  number,
  number,
  number,
])[] = [
  [0.0, 0.25, 6.8], // 01/05 Origin — Hero Crystal
  [-1.4, -2.8, 0.5], // 02/05 Architecture — Transition corridor
  [-1.0, -5.9, -7.8], // 03.A Waygo Globe (artifact at x = +2.4)
  [1.0, -8.7, -14.3], // 03.B SkillForge Nodes (artifact at x = -2.4)
  [-1.0, -11.3, -20.6], // 03.C Data Topology (artifact at x = +2.3)
  [0.0, -14.2, -27.5], // 04/05 Harmonics — Beyond Code
  [0.0, -16.8, -33.5], // 05/05 Transmission — Contact
] as const;

export const CAMERA_LOOKAT_POINTS: readonly (readonly [
  number,
  number,
  number,
])[] = [
  [0.35, 0.35, 0.0], // Hero Crystal center
  [0.6, -3.2, -5.5], // Looking into depth corridor
  [1.1, -6.15, -12.0], // Frame Waygo slightly right of center
  [-1.1, -8.95, -18.5], // Frame SkillForge slightly left of center
  [1.05, -11.55, -24.8], // Frame Data Topology slightly right of center
  [0.0, -14.6, -32.5], // Open harmonic horizon
  [0.0, -17.2, -39.0], // Final spatial vanishing axis
] as const;

export interface ScrollTelemetryState {
  progress: number;
  velocity: number;
  smoothVelocity: number;
  chapterIndex: number;
  mouseNdcX: number;
  mouseNdcY: number;
  mousePxX: number;
  mousePxY: number;
  themeMix: number;
  targetThemeMix: number;
  focusedSlug: string | null;
  hoveredSlug: string | null;
  sceneReady: boolean;
  preloaderComplete: boolean;
  harmonicPulse: number;
  harmonicFreqs: [number, number, number, number];
}

export const scrollTelemetry: ScrollTelemetryState = {
  progress: 0,
  velocity: 0,
  smoothVelocity: 0,
  chapterIndex: 0,
  mouseNdcX: 0,
  mouseNdcY: 0,
  mousePxX: 0,
  mousePxY: 0,
  themeMix: 0,
  targetThemeMix: 0,
  focusedSlug: null,
  hoveredSlug: null,
  sceneReady: false,
  preloaderComplete: false,
  harmonicPulse: 0,
  harmonicFreqs: [261.63, 392.0, 493.88, 587.33],
};

type ChapterListener = (chapterIndex: number) => void;
type FocusListener = (slug: string | null) => void;
type BooleanListener = (value: boolean) => void;

const chapterListeners = new Set<ChapterListener>();
const focusListeners = new Set<FocusListener>();
const sceneReadyListeners = new Set<BooleanListener>();
const preloaderListeners = new Set<BooleanListener>();

export function clamp01(value: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

export function computeChapterIndex(progress: number): number {
  const p = clamp01(progress);
  for (let i = 0; i < CHAPTERS.length; i++) {
    const ch = CHAPTERS[i];
    if (i === CHAPTERS.length - 1) {
      return i;
    }
    if (p >= ch.scrollStart && p < ch.scrollEnd) {
      return i;
    }
  }
  return 0;
}

export function remapProgressToSplineT(progress: number): number {
  const p = clamp01(progress);
  const domStops = [0.0, 0.2, 0.39, 0.54, 0.69, 0.84, 1.0];
  const lastIdx = domStops.length - 1;

  for (let i = 0; i < lastIdx; i++) {
    const a = domStops[i];
    const b = domStops[i + 1];
    if (p <= b || i === lastIdx - 1) {
      const local = (p - a) / Math.max(0.0001, b - a);
      return clamp01((i + local) / lastIdx);
    }
  }
  return 1;
}

export function getActiveArtifactSlug(progress: number): string | null {
  const p = clamp01(progress);
  if (p < 0.31 || p > 0.77) return null;

  let closestSlug: string | null = null;
  let minDistance = Number.POSITIVE_INFINITY;

  for (const project of FLAGSHIP_PROJECTS) {
    if (!project.artifact) continue;
    const distance = Math.abs(p - project.artifact.scrollAnchor);
    if (distance < minDistance) {
      minDistance = distance;
      closestSlug = project.slug;
    }
  }

  return minDistance <= 0.11 ? closestSlug : null;
}

export function createCameraSplines(): {
  positionCurve: THREE.CatmullRomCurve3;
  lookAtCurve: THREE.CatmullRomCurve3;
} {
  const positionVectors = CAMERA_POSITION_POINTS.map(
    ([x, y, z]) => new THREE.Vector3(x, y, z)
  );
  const lookAtVectors = CAMERA_LOOKAT_POINTS.map(
    ([x, y, z]) => new THREE.Vector3(x, y, z)
  );

  return {
    positionCurve: new THREE.CatmullRomCurve3(
      positionVectors,
      false,
      "catmullrom",
      0.45
    ),
    lookAtCurve: new THREE.CatmullRomCurve3(
      lookAtVectors,
      false,
      "catmullrom",
      0.45
    ),
  };
}

export function setScrollProgress(nextProgress: number, nextVelocity: number): number {
  const clamped = clamp01(nextProgress);
  scrollTelemetry.progress = clamped;
  scrollTelemetry.velocity = nextVelocity;

  const nextChapter = computeChapterIndex(clamped);
  if (nextChapter !== scrollTelemetry.chapterIndex) {
    scrollTelemetry.chapterIndex = nextChapter;
    chapterListeners.forEach((listener) => listener(nextChapter));
  }
  return nextChapter;
}

export function setFocusedSlug(slug: string | null): void {
  if (scrollTelemetry.focusedSlug === slug) return;
  scrollTelemetry.focusedSlug = slug;
  focusListeners.forEach((listener) => listener(slug));
}

export function markSceneReady(): void {
  if (scrollTelemetry.sceneReady) return;
  scrollTelemetry.sceneReady = true;
  sceneReadyListeners.forEach((listener) => listener(true));
}

export function markPreloaderComplete(): void {
  if (scrollTelemetry.preloaderComplete) return;
  scrollTelemetry.preloaderComplete = true;
  preloaderListeners.forEach((listener) => listener(true));
}

export function subscribeChapter(listener: ChapterListener): () => void {
  chapterListeners.add(listener);
  return () => {
    chapterListeners.delete(listener);
  };
}

export function subscribeFocus(listener: FocusListener): () => void {
  focusListeners.add(listener);
  return () => {
    focusListeners.delete(listener);
  };
}

export function subscribeSceneReady(listener: BooleanListener): () => void {
  sceneReadyListeners.add(listener);
  if (scrollTelemetry.sceneReady) {
    listener(true);
  }
  return () => {
    sceneReadyListeners.delete(listener);
  };
}

export function subscribePreloaderComplete(listener: BooleanListener): () => void {
  preloaderListeners.add(listener);
  if (scrollTelemetry.preloaderComplete) {
    listener(true);
  }
  return () => {
    preloaderListeners.delete(listener);
  };
}
