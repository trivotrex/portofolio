import { Navbar } from "@/components/layout/Navbar";
import { PortfolioClient } from "@/components/PortfolioClient";
import { PROJECTS } from "@/data/projects";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      <Navbar />
      <PortfolioClient projects={PROJECTS} />
    </div>
  );
}
