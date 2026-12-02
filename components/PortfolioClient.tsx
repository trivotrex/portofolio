"use client";

import { useState } from "react";
import type { ProjectItem } from "@/types/portfolio";
import { WelcomeProvider } from "@/components/motion/WelcomeCurtain";
import { HeroSection } from "@/components/hero/HeroSection";
import { StoryActSection } from "@/components/sections/StoryActSection";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { CaseStudyDrawer } from "@/components/projects/CaseStudyDrawer";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { CampusLeadershipSection } from "@/components/sections/CampusLeadershipSection";
import { CredentialsSection } from "@/components/sections/CredentialsSection";
import { AboutCreativeSection } from "@/components/sections/AboutCreativeSection";
import { ContactFooter } from "@/components/sections/ContactFooter";

interface PortfolioClientProps {
  projects: ProjectItem[];
}

export function PortfolioClient({ projects }: PortfolioClientProps) {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const featuredProjects = projects.filter((project) => project.featured);
  const activeProject =
    projects.find((project) => project.slug === activeSlug) ?? null;

  return (
    <WelcomeProvider>
      <main id="main-content">
        {/* Act 1 — Hero Entrance */}
        <HeroSection
          featuredProjects={featuredProjects}
          onInspectProject={setActiveSlug}
        />

        {/* Act 2 — Story / About Scrollytelling Reveal */}
        <StoryActSection />

        {/* Act 3 — Featured Projects (Stacking Cards & Shared-Layout Filters) */}
        <ProjectsSection
          projects={projects}
          onOpenCaseStudy={setActiveSlug}
        />

        {/* Supporting Proof & Creative Craft */}
        <CapabilitiesSection />
        <CampusLeadershipSection />
        <CredentialsSection />
        <AboutCreativeSection />
      </main>

      {/* Act 4 — Contact Finale */}
      <ContactFooter />

      <CaseStudyDrawer
        project={activeProject}
        onClose={() => setActiveSlug(null)}
      />
    </WelcomeProvider>
  );
}
