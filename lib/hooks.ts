"use client";

import { useSyncExternalStore } from "react";
import { audioEngine } from "@/lib/audio";
import { detectDeviceTier } from "@/lib/deviceTier";
import {
  scrollTelemetry,
  subscribeChapter,
  subscribeFocus,
} from "@/lib/scroll";
import type { DeviceTierConfig } from "@/types/portfolio";

const DEFAULT_DEVICE_TIER: DeviceTierConfig = {
  tier: "high",
  dpr: [1, 2],
  particleCount: 900,
  enablePostProcessing: true,
  enableWebGL: true,
  geometryDetail: "high",
  prefersReducedMotion: false,
};

let cachedClientTier: DeviceTierConfig | null = null;

function getClientDeviceTier(): DeviceTierConfig {
  if (!cachedClientTier) {
    cachedClientTier = detectDeviceTier();
  }
  return cachedClientTier;
}

function subscribeNoop(): () => void {
  return () => {};
}

function subscribeAudioStore(onChange: () => void): () => void {
  return audioEngine.subscribe(() => onChange());
}

function subscribeChapterStore(onChange: () => void): () => void {
  return subscribeChapter(() => onChange());
}

function subscribeFocusStore(onChange: () => void): () => void {
  return subscribeFocus(() => onChange());
}

export function useAudioEnabled(): boolean {
  return useSyncExternalStore(
    subscribeAudioStore,
    () => audioEngine.isEnabled(),
    () => false
  );
}

export function useChapterIndex(): number {
  return useSyncExternalStore(
    subscribeChapterStore,
    () => scrollTelemetry.chapterIndex,
    () => 0
  );
}

export function useFocusedSlug(): string | null {
  return useSyncExternalStore(
    subscribeFocusStore,
    () => scrollTelemetry.focusedSlug,
    () => null
  );
}

export function useDeviceTier(): DeviceTierConfig {
  return useSyncExternalStore(
    subscribeNoop,
    getClientDeviceTier,
    () => DEFAULT_DEVICE_TIER
  );
}
