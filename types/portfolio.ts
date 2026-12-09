export type ProjectCategory =
  | "Full-Stack"
  | "Geospatial & 3D"
  | "Data Science"
  | "Interactive Tools"
  | "Creative & Media";

export type ProjectPreviewType =
  | "image"
  | "waygo-atlas"
  | "data-topology"
  | "piano-media";

export type ArtifactKind =
  | "waygo-globe"
  | "skillforge-nodes"
  | "data-topology";

export type ChapterId =
  | "origin"
  | "works"
  | "architecture"
  | "credentials"
  | "harmonics"
  | "transmission";

export type DeviceTier = "high" | "medium" | "fallback";

export type ThemePolarity = "light" | "dark";

export interface DeviceTierConfig {
  tier: DeviceTier;
  dpr: [number, number];
  particleCount: number;
  enablePostProcessing: boolean;
  enableWebGL: boolean;
  geometryDetail: "high" | "medium" | "low";
  prefersReducedMotion: boolean;
}

export interface ArtifactMetric {
  label: string;
  value: string;
}

export interface SpatialArtifactConfig {
  kind: ArtifactKind;
  telemetryCode: string;
  worldPosition: readonly [number, number, number];
  cameraFocusPosition: readonly [number, number, number];
  cameraFocusTarget: readonly [number, number, number];
  scrollAnchor: number;
  stationAlign: "left" | "right";
  metrics: readonly ArtifactMetric[];
}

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
  liveTagline?: string;
  featurePills?: readonly string[];
  previewType: ProjectPreviewType;
  previewImage?: ProjectImage;
  gallery?: ProjectImage[];
  artifact?: SpatialArtifactConfig;
  summary: string;
  problem: string;
  architecture: string;
  highlights: string[];
  stack: string[];
  impactNote: string;
}

export interface ChapterMeta {
  id: ChapterId;
  index: number;
  indexLabel: string;
  code: string;
  title: string;
  scrollStart: number;
  scrollEnd: number;
  scrollTarget: number;
}

export interface PianoChordVoicing {
  id: string;
  name: string;
  notation: string;
  character: string;
  notes: readonly string[];
  frequencies: readonly [number, number, number, number];
  ratios: readonly [number, number, number, number];
}

export interface SiteCopyConfig {
  brandMark: string;
  heroTitle: string;
  heroRole: string;
  heroStatement: string;
  heroCta: string;
  architectureHeading: string;
  architectureThesis: string;
  worksHeading: string;
  worksSubhead: string;
  credentialsHeading: string;
  credentialsSubhead: string;
  pianoHeading: string;
  pianoTagline: string;
  pianoDescription: string;
  contactHeading: string;
  contactSubhead: string;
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
  credentialId?: string;
  featured?: boolean;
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
  trivmuse?: {
    handle: string;
    email: string;
    instagramUrl: string;
    linktreeUrl: string;
    channels: readonly string[];
  };
  aboutParagraphs: string[];
  capabilities: CapabilityGroup[];
  committees: CommitteeItem[];
  achievements: AchievementItem[];
}
