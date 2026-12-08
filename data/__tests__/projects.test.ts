import { describe, expect, it } from "vitest";
import {
  ARCHIVE_PROJECTS,
  CHAPTERS,
  FLAGSHIP_PROJECTS,
  PIANO_CHORDS,
  PROJECTS,
  getProjectBySlug,
} from "@/data/projects";
import { PROFILE } from "@/data/profile";

describe("decoupled portfolio data integrity", () => {
  it("defines 5 contiguous chapters from 0.0 to 1.0", () => {
    expect(CHAPTERS).toHaveLength(5);
    expect(CHAPTERS[0].scrollStart).toBe(0);
    expect(CHAPTERS[CHAPTERS.length - 1].scrollEnd).toBe(1);
    for (let i = 1; i < CHAPTERS.length; i++) {
      expect(CHAPTERS[i].scrollStart).toBe(CHAPTERS[i - 1].scrollEnd);
    }
  });

  it("provides 3 flagship 3D artifacts with distinct kinds and ascending scroll anchors", () => {
    expect(FLAGSHIP_PROJECTS).toHaveLength(3);
    expect(FLAGSHIP_PROJECTS.map((p) => p.slug)).toEqual([
      "waygo",
      "skillforge",
      "data-topology-engine",
    ]);

    const kinds = new Set(FLAGSHIP_PROJECTS.map((p) => p.artifact?.kind));
    expect(kinds).toEqual(
      new Set(["waygo-globe", "skillforge-nodes", "data-topology"])
    );

    const anchors = FLAGSHIP_PROJECTS.map((p) => p.artifact?.scrollAnchor ?? 0);
    expect(anchors[0]).toBeLessThan(anchors[1]);
    expect(anchors[1]).toBeLessThan(anchors[2]);
  });

  it("retains archive projects and unique slugs across all projects", () => {
    expect(ARCHIVE_PROJECTS.length).toBeGreaterThanOrEqual(3);
    const slugs = PROJECTS.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(getProjectBySlug("waygo")?.liveUrl).toBe("https://gowaygo.vercel.app");
    expect(getProjectBySlug("skillforge")?.liveUrl).toBe("https://skillforge.my.id");
    expect(getProjectBySlug("unfoldly")?.liveUrl).toBe("https://unfoldly.vercel.app");
  });

  it("includes 4 valid 4-note classical piano voicings and verified profile metadata", () => {
    expect(PIANO_CHORDS).toHaveLength(4);
    for (const chord of PIANO_CHORDS) {
      expect(chord.notes).toHaveLength(4);
      expect(chord.frequencies).toHaveLength(4);
      expect(chord.ratios).toHaveLength(4);
    }
    expect(PROFILE.name).toBe("Nathaniel Bonafena");
    expect(PROFILE.committees).toHaveLength(3);
    expect(PROFILE.achievements).toHaveLength(9);
  });
});
