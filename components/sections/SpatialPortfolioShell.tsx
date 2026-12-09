"use client";

import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import { useDeviceTier, useFocusedSlug } from "@/lib/hooks";
import { setFocusedSlug } from "@/lib/scroll";
import { Preloader } from "@/components/hud/Preloader";
import { HudFrame } from "@/components/hud/HudFrame";
import { ArchitecturalDrawer } from "@/components/hud/ArchitecturalDrawer";
import { DossierDrawer } from "@/components/hud/DossierDrawer";
import { CertificateLightbox } from "@/components/hud/CertificateLightbox";
import { HeroChapter } from "@/components/sections/HeroChapter";
import { WorksChapter } from "@/components/sections/WorksChapter";
import { ProfileChapter } from "@/components/sections/ProfileChapter";
import { CredentialsChapter } from "@/components/sections/CredentialsChapter";
import { PianoChapter } from "@/components/sections/PianoChapter";
import { ContactChapter } from "@/components/sections/ContactChapter";
import { ReducedMotionBackdrop } from "@/components/fallback/ReducedMotionBackdrop";
import type { AchievementItem, ProjectItem } from "@/types/portfolio";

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
  const [selectedCertificate, setSelectedCertificate] =
    useState<AchievementItem | null>(null);

  const handleInspectArtifact = useCallback((slug: string) => {
    setDossierOpen(false);
    setSelectedCertificate(null);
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

      {/* Persistent Architectural Top HUD Rail & Coordinate Readout */}
      <HudFrame tier={tierConfig.tier} onResetFocus={handleCloseArtifact} />

      {/* 6-Chapter Editorial Spatial Exhibition */}
      <main id="main-content" className="pointer-events-none relative z-10">
        <HeroChapter />
        <WorksChapter onInspectArtifact={handleInspectArtifact} />
        <ProfileChapter onOpenDossier={() => setDossierOpen(true)} />
        <CredentialsChapter onSelectCertificate={setSelectedCertificate} />
        <PianoChapter tierConfig={tierConfig} />
        <ContactChapter archiveProjects={archiveProjects} />
      </main>

      {/* Architectural Artifact Dossier Drawer */}
      <ArchitecturalDrawer
        project={activeProject}
        onClose={handleCloseArtifact}
      />

      {/* UC Leadership, Credentials & Archive Projects Drawer */}
      <DossierDrawer
        open={dossierOpen}
        onClose={() => setDossierOpen(false)}
        archiveProjects={archiveProjects}
      />

      {/* Zoom Certificate Preview Lightbox */}
      <CertificateLightbox
        achievement={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </div>
  );
}
