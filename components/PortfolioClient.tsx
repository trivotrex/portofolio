"use client";

import { useState } from "react";
import type { ProjectItem } from "@/types/portfolio";
import { HeroSection } from "@/components/hero/HeroSection";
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
    <>
      <main id="main-content">
        <HeroSection
          featuredProjects={featuredProjects}
          onInspectProject={setActiveSlug}
        />
        <ProjectsSection
          projects={projects}
          onOpenCaseStudy={setActiveSlug}
        />
        <CapabilitiesSection />
        <CampusLeadershipSection />
        <CredentialsSection />
        <AboutCreativeSection />
      </main>

      <ContactFooter />

      <CaseStudyDrawer
        project={activeProject}
        onClose={() => setActiveSlug(null)}
      />
    </>
  );
}
