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

export type AchievementCategory =
  | "Google for Education"
  | "IBM SkillsBuild"
  | "Competitions & Assessments";

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  category: AchievementCategory;
  issuedDate: string;
  validThrough?: string;
  year: string;
  credentialBadge?: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  verifyUrl?: string;
}

export interface CommitteeItem {
  id: string;
  shortCode: string;
  organization: string;
  fullName: string;
  role: string;
  period: string;
  institution: string;
  summary: string;
  focusAreas: string[];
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
  committees: CommitteeItem[];
  achievements: AchievementItem[];
}
