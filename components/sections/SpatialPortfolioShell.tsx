"use client";

import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import { useDeviceTier, useFocusedSlug } from "@/lib/hooks";
import { setFocusedSlug } from "@/lib/scroll";
import { Preloader } from "@/components/hud/Preloader";
import { HudFrame } from "@/components/hud/HudFrame";
import { ArchitecturalDrawer } from "@/components/hud/ArchitecturalDrawer";
import { DossierDrawer } from "@/components/hud/DossierDrawer";
import { HeroChapter } from "@/components/sections/HeroChapter";
import { ProfileChapter } from "@/components/sections/ProfileChapter";
import { WorksChapter } from "@/components/sections/WorksChapter";
import { PianoChapter } from "@/components/sections/PianoChapter";
import { ContactChapter } from "@/components/sections/ContactChapter";
import { ReducedMotionBackdrop } from "@/components/fallback/ReducedMotionBackdrop";
import type { ProjectItem } from "@/types/portfolio";

const SceneRoot = dynamic(
  () => import("@/components/canvas/SceneRoot").then((mod) => mod.SceneRoot),
  { ssr: false }
);

interface SpatialPortfolioShellProps {
  flagshipProjects: readonly ProjectItem[];
  archiveProjects: readonly ProjectItem[];
}

export function SpatialPortfolioShell({
  flagshipProjects,
  archiveProjects,
}: SpatialPortfolioShellProps) {
  const tierConfig = useDeviceTier();
  const focusedSlug = useFocusedSlug();
  const [dossierOpen, setDossierOpen] = useState(false);

  const handleInspectArtifact = useCallback((slug: string) => {
    setDossierOpen(false);
    setFocusedSlug(slug);
  }, []);

  const handleCloseArtifact = useCallback(() => {
    setFocusedSlug(null);
  }, []);

  const activeProject =
    flagshipProjects.find((project) => project.slug === focusedSlug) ?? null;

  return (
    <div className="relative min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      {/* Persistent Fixed WebGL World or Reduced-Motion SVG Fallback */}
      {tierConfig.enableWebGL ? (
        <SceneRoot tierConfig={tierConfig} />
      ) : (
        <ReducedMotionBackdrop />
      )}

      {/* Asset & Shader-Tracking Monospace Preloader */}
      <Preloader
        enableWebGL={tierConfig.enableWebGL}
        prefersReducedMotion={tierConfig.prefersReducedMotion}
      />

      {/* Persistent Telemetry HUD */}
      <HudFrame tier={tierConfig.tier} onResetFocus={handleCloseArtifact} />

      {/* 5-Chapter Spatial Scroll DOM */}
      <main id="main-content" className="pointer-events-none relative z-10">
        <HeroChapter />
        <ProfileChapter onOpenDossier={() => setDossierOpen(true)} />
        <WorksChapter
          projects={flagshipProjects}
          onInspectArtifact={handleInspectArtifact}
        />
        <PianoChapter tierConfig={tierConfig} />
        <ContactChapter archiveProjects={archiveProjects} />
      </main>

      {/* Architectural Artifact Dossier Drawer */}
      <ArchitecturalDrawer
        project={activeProject}
        onClose={handleCloseArtifact}
      />

      {/* UC Leadership, 9 Credentials & Archive Projects Drawer */}
      <DossierDrawer
        open={dossierOpen}
        onClose={() => setDossierOpen(false)}
        archiveProjects={archiveProjects}
      />
    </div>
  );
}
