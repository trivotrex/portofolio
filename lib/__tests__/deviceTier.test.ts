import { describe, expect, it } from "vitest";
import { classifyDeviceTier } from "@/lib/deviceTier";

describe("deviceTier classification", () => {
  it("selects fallback tier when prefers-reduced-motion is enabled", () => {
    const config = classifyDeviceTier({
      prefersReducedMotion: true,
      supportsWebGL: true,
      supportsWebGL2: true,
      hardwareConcurrency: 16,
      deviceMemory: 32,
      isCoarsePointer: false,
      viewportWidth: 1440,
    });

    expect(config.tier).toBe("fallback");
    expect(config.enableWebGL).toBe(false);
    expect(config.enablePostProcessing).toBe(false);
    expect(config.particleCount).toBe(0);
  });

  it("selects fallback tier when WebGL is unsupported", () => {
    const config = classifyDeviceTier({
      prefersReducedMotion: false,
      supportsWebGL: false,
      supportsWebGL2: false,
      hardwareConcurrency: 8,
      deviceMemory: 8,
      isCoarsePointer: false,
      viewportWidth: 1280,
    });

    expect(config.tier).toBe("fallback");
    expect(config.enableWebGL).toBe(false);
  });

  it("downgrades gracefully to medium tier on compact touch or low-core devices", () => {
    const config = classifyDeviceTier({
      prefersReducedMotion: false,
      supportsWebGL: true,
      supportsWebGL2: true,
      hardwareConcurrency: 2,
      deviceMemory: 2,
      isCoarsePointer: true,
      viewportWidth: 390,
    });

    expect(config.tier).toBe("medium");
    expect(config.enableWebGL).toBe(true);
    expect(config.enablePostProcessing).toBe(false);
    expect(config.dpr).toEqual([1, 1.5]);
    expect(config.particleCount).toBe(350);
  });

  it("enables full high tier on capable WebGL2 desktop environments", () => {
    const config = classifyDeviceTier({
      prefersReducedMotion: false,
      supportsWebGL: true,
      supportsWebGL2: true,
      hardwareConcurrency: 12,
      deviceMemory: 16,
      isCoarsePointer: false,
      viewportWidth: 1440,
    });

    expect(config.tier).toBe("high");
    expect(config.enablePostProcessing).toBe(true);
    expect(config.dpr).toEqual([1, 2]);
    expect(config.particleCount).toBe(900);
  });
});
