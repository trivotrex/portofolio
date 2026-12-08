import { SpatialPortfolioShell } from "@/components/sections/SpatialPortfolioShell";
import { ARCHIVE_PROJECTS, FLAGSHIP_PROJECTS } from "@/data/projects";

export default function HomePage() {
  return (
    <SpatialPortfolioShell
      flagshipProjects={FLAGSHIP_PROJECTS}
      archiveProjects={ARCHIVE_PROJECTS}
    />
  );
}
