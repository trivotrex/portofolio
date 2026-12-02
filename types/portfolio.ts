export type ProjectCategory =
  | "Full-Stack"
  | "Geospatial & 3D"
  | "Interactive Tools"
  | "Creative & Media";

export type ProjectPreviewType = "image" | "waygo-atlas" | "piano-media";

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  featured: boolean;
  year: string;
  role: string;
  status: "Live" | "Case study" | "Ongoing";
  domainLabel: string;
  liveUrl?: string;
  repoUrl?: string;
  previewType: ProjectPreviewType;
  previewImage?: ProjectImage;
  gallery?: ProjectImage[];
  summary: string;
  problem: string;
  architecture: string;
  highlights: string[];
  stack: string[];
  impactNote: string;
}

export interface CapabilityGroup {
  index: string;
  title: string;
  description: string;
  items: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
}

export interface ProfileConfig {
  name: string;
  handle: string;
  siteUrl: string;
  location: string;
  availability: string;
  headline: string;
  subhead: string;
  email: string;
  education: {
    institution: string;
    program: string;
    scholarship: string;
    detail: string;
  };
  links: {
    github: string;
    linkedin: string;
    piano: string;
  };
  aboutParagraphs: string[];
  capabilities: CapabilityGroup[];
  achievements: AchievementItem[];
}
