import { describe, expect, it } from "vitest";
import { createCameraSplines } from "@/lib/cameraSpline";
import {
  CAMERA_LOOKAT_POINTS,
  CAMERA_POSITION_POINTS,
  clamp01,
  computeChapterIndex,
  getActiveArtifactSlug,
} from "@/lib/scroll";

describe("scroll spline & chapter telemetry", () => {
  it("clamps progress safely between 0 and 1", () => {
    expect(clamp01(-0.5)).toBe(0);
    expect(clamp01(0.42)).toBe(0.42);
    expect(clamp01(1.8)).toBe(1);
    expect(clamp01(Number.NaN)).toBe(0);
  });

  it("maps scroll progress cleanly across chapters 01/05 through 05/05", () => {
    expect(computeChapterIndex(0.0)).toBe(0);
    expect(computeChapterIndex(0.159)).toBe(0);
    expect(computeChapterIndex(0.16)).toBe(1);
    expect(computeChapterIndex(0.32)).toBe(2);
    expect(computeChapterIndex(0.65)).toBe(2);
    expect(computeChapterIndex(0.74)).toBe(3);
    expect(computeChapterIndex(0.9)).toBe(4);
    expect(computeChapterIndex(1.0)).toBe(4);
  });

  it("identifies the nearest flagship artifact along the spline", () => {
    expect(getActiveArtifactSlug(0.1)).toBeNull();
    expect(getActiveArtifactSlug(0.375)).toBe("waygo");
    expect(getActiveArtifactSlug(0.54)).toBe("skillforge");
    expect(getActiveArtifactSlug(0.69)).toBe("data-topology-engine");
    expect(getActiveArtifactSlug(0.95)).toBeNull();
  });

  it("constructs smooth matched position and lookAt CatmullRom curves", () => {
    expect(CAMERA_POSITION_POINTS.length).toBe(CAMERA_LOOKAT_POINTS.length);
    const { positionCurve, lookAtCurve } = createCameraSplines();
    const startPos = positionCurve.getPointAt(0);
    const endPos = positionCurve.getPointAt(1);
    const midTarget = lookAtCurve.getPointAt(0.5);

    expect(startPos.z).toBeGreaterThan(endPos.z);
    expect(Number.isFinite(midTarget.x)).toBe(true);
    expect(Number.isFinite(midTarget.y)).toBe(true);
    expect(Number.isFinite(midTarget.z)).toBe(true);
  });
});
