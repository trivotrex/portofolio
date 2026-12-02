import type { ProjectCategory, ProjectItem } from "@/types/portfolio";

export const PROJECT_CATEGORIES: readonly ("All" | ProjectCategory)[] = [
  "All",
  "Full-Stack",
  "Geospatial & 3D",
  "Interactive Tools",
  "Creative & Media",
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    slug: "skillforge",
    index: "01",
    title: "SkillForge",
    subtitle: "Verified campus squad matching & talent board",
    category: "Full-Stack",
    featured: true,
    year: "2026",
    role: "Creator & Full-Stack Engineer",
    status: "Live",
    domainLabel: "skillforge.my.id",
    liveUrl: "https://skillforge.my.id",
    previewType: "image",
    previewImage: {
      src: "/projects/skillforge.png",
      alt: "SkillForge live web application showing the verified campus board and interactive role fit simulator",
      caption:
        "Live role simulator, verified .ac.id/.edu onboarding, and multi-campus opportunity board.",
    },
    summary:
      "Campus networking and verified skill-matching web application built with Next.js, TypeScript, and Supabase for hackathons, student startups, and campus organizations.",
    problem:
      "University builders struggle to assemble reliable cross-functional teams across majors and campuses because generic social feeds lack structured skill verification, role clarity, and low-friction pitching.",
    architecture:
      "Built on Next.js App Router and TypeScript backed by Supabase Postgres, Auth, and Storage. Campus identity is gated with .ac.id and .edu OTP email verification, while profiles, project listings, and skill-fit scoring resolve cleanly across a relational schema with responsive mobile-first layouts and bilingual EN/ID support.",
    highlights: [
      "Interactive live role simulator calculating skill-fit before candidates pitch in 30 seconds",
      "Verified .ac.id & .edu campus email OTP onboarding and peer-vouched skill profiles",
      "Searchable, keyboard-accessible directory filtering by campus, track, category, and skills",
      "Private shortlisted squad chat and Supabase Storage media delivery",
    ],
    stack: [
      "Next.js (App Router)",
      "TypeScript",
      "Tailwind CSS",
      "Supabase Postgres",
      "Supabase Auth & Storage",
    ],
    impactNote:
      "Production multi-campus directory active across UC with expansion tracks for BINUS, ITB, ITS, IPB, and Atma Jaya.",
  },
  {
    slug: "waygo",
    index: "02",
    title: "Waygo",
    subtitle: "Global 3D public transit atlas",
    category: "Geospatial & 3D",
    featured: true,
    year: "2026",
    role: "Creator & Creative Technologist",
    status: "Live",
    domainLabel: "gowaygo.vercel.app",
    liveUrl: "https://gowaygo.vercel.app",
    previewType: "waygo-atlas",
    summary:
      "3D global public transit atlas deployed on Vercel featuring scroll-driven globe camera transitions, geocoding search, transit line visualization, fare info, and arrival estimates.",
    problem:
      "Public transit information is fragmented across city-specific apps and static PDF maps, making cross-city comparison of network geometry, fares, and headways slow and disconnected.",
    architecture:
      "Engineered a WebGL/3D globe experience coupled with scroll-linked camera interpolation, geocoding queries, and structured transit corridor layers. Route geometry, fare bands, and estimated arrival intervals synchronize cleanly with viewport scroll state and user search selections.",
    highlights: [
      "Smooth scroll-driven 3D globe transitions across global metropolitan transit networks",
      "Integrated geocoding lookup paired with transit line and station overlay rendering",
      "Contextual fare/pricing breakdown and live-style arrival estimation panels",
      "Deployed globally on Vercel with responsive touch and desktop navigation",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "3D Globe & Geospatial Viz",
      "Geocoding API",
      "Tailwind CSS",
      "Vercel",
    ],
    impactNote:
      "Interactive geospatial showcase translating complex urban rail and transit data into fluid spatial exploration.",
  },
  {
    slug: "unfoldly",
    index: "03",
    title: "Unfoldly",
    subtitle: "Interactive digital letters & keepsake studio",
    category: "Interactive Tools",
    featured: true,
    year: "2026",
    role: "Creator & Product Engineer",
    status: "Live",
    domainLabel: "unfoldly.vercel.app",
    liveUrl: "https://unfoldly.vercel.app",
    previewType: "image",
    previewImage: {
      src: "/projects/unfoldly.png",
      alt: "Unfoldly interactive digital stationery studio showing the tactile crimson wax seal envelope",
      caption:
        "Interactive wax seal envelope preview, 14 handcrafted themes, and keepsake studio workflow.",
    },
    summary:
      "Interactive digital stationery and keepsake studio where senders craft customizable letters with crimson wax seals, scratch foil, Polaroid memories, ambient audio, and playable mini-games.",
    problem:
      "Digital messages and greeting cards feel disposable compared to physical stationery, yet physical letters cannot carry synchronized ambient audio, interactive reveals, or instant mobile sharing.",
    architecture:
      "Structured as a modular studio editor and zero-app recipient viewer on Next.js and Vercel. Senders pick from 14 themes across 6 occasions, attach up to 5 captioned Polaroid frames, ambient music, or secret-question locks, and share a link or printable QR card—with local Indonesian checkout via Bayar.gg (QRIS, e-wallets, Virtual Account).",
    highlights: [
      "Four tactile unboxing mechanics: crimson wax seal, metallic scratch foil, gift ribbon, and balloon pop",
      "Playable mini-game keepsakes including Constellation Connect and Memory Match Keepsake",
      "Up to 5 captioned Polaroid memories, ambient audio, countdown locks, and high-res printable QR cards",
      "End-to-end payment integration via Bayar.gg supporting QRIS, GoPay, OVO, DANA, and Virtual Accounts",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Framer Motion",
      "Tailwind CSS",
      "Bayar.gg Checkout",
      "Vercel",
    ],
    impactNote:
      "Zero-install mobile recipient experience combining editorial stationery craft with interactive browser micro-experiences.",
  },
  {
    slug: "facebook-mobile-ui",
    index: "04",
    title: "Facebook Mobile UI/UX System",
    subtitle: "8-screen high-fidelity component & navigation study",
    category: "Interactive Tools",
    featured: false,
    year: "2025",
    role: "UI/UX Designer",
    status: "Case study",
    domainLabel: "figma / design-system",
    previewType: "image",
    previewImage: {
      src: "/assets/full-figma-img.png",
      alt: "Complete 8-screen Facebook mobile UI/UX component system in Figma",
      caption: "Full 8-screen component system overview: Login, Home Feed, Marketplace, Menu, and Profile tabs.",
    },
    gallery: [
      {
        src: "/assets/full-figma-img.png",
        alt: "Complete 8-screen Figma component overview",
        caption: "01 — Full 8-screen component system overview",
      },
      {
        src: "/assets/facebook-home.png",
        alt: "Facebook Mobile Home Feed recreation",
        caption: "02 — Home Feed & Stories strip",
      },
      {
        src: "/assets/facebook-marketplace.png",
        alt: "Facebook Mobile Marketplace recreation",
        caption: "03 — Marketplace product grid",
      },
      {
        src: "/assets/facebook-profile.png",
        alt: "Facebook Mobile Profile screen recreation",
        caption: "04 — Multi-tab Profile layout",
      },
    ],
    summary:
      "High-fidelity mobile interface study built in Figma spanning 8 core screens—Login, Feed, Marketplace, Navigation Menu, and Profile tabs—focused on token consistency and reusable navigation primitives.",
    problem:
      "Large consumer social applications pack dense navigation, media feeds, and commerce grids onto narrow mobile viewports where inconsistent spacing quickly degrades scannability.",
    architecture:
      "Constructed a reusable Figma component library covering top bar icons, primary/secondary button variants, story strips, marketplace listing cards, and multi-tab profile flows under consistent spacing rules.",
    highlights: [
      "Reusable component library for navigation bars, icon states, and interactive buttons",
      "Structured feed cards, stories strip, and two-column marketplace listing grids",
      "Multi-tab profile navigation (Posts, Photos, About) and modal interaction flows",
    ],
    stack: ["Figma", "Design Systems", "Component Variants", "Mobile UI/UX"],
    impactNote:
      "Foundational visual craft study bridging systematic component design with production frontend implementation.",
  },
  {
    slug: "trivmuse-piano-studio",
    index: "05",
    title: "trivmuse — Piano & Visual Storytelling",
    subtitle: "Classical piano performance & acoustic study archive",
    category: "Creative & Media",
    featured: false,
    year: "Ongoing",
    role: "Classical Pianist & Creator",
    status: "Ongoing",
    domainLabel: "linktr.ee/trivmuse",
    liveUrl: "https://linktr.ee/trivmuse",
    previewType: "piano-media",
    summary:
      "Personal creative practice dedicated to classical piano performance, acoustic phrasing, and visual media—shaping how I design rhythm, motion curves, and tactile feedback in software.",
    problem:
      "Software interfaces often feel mechanical when motion curves and interaction feedback are tuned by arbitrary numbers rather than human pacing and acoustic sensitivity.",
    architecture:
      "Sustained repertoire practice and recording workflows published via trivmuse, directly informing the Web Audio harmonic keyboard and eased motion language used across this portfolio.",
    highlights: [
      "Classical repertoire study emphasizing dynamic control, voicing, and temporal pacing",
      "Visual storytelling and performance clips curated through trivmuse",
      "Direct inspiration for custom Web Audio harmonic synthesis and 60fps UI transitions",
    ],
    stack: ["Classical Piano", "Acoustic Performance", "Web Audio API", "Visual Media"],
    impactNote:
      "Bridges artistic discipline with software engineering through deliberate rhythm and tactile detail.",
  },
];

/*
 * MODULAR ENTRY TEMPLATE
 * Copy and append inside PROJECTS above to add new software, data science, hackathon, or creative entries:
 *
 * {
 *   slug: "my-new-project",
 *   index: "06",
 *   title: "Project Title",
 *   subtitle: "Short one-line descriptor",
 *   category: "Full-Stack", // "Full-Stack" | "Geospatial & 3D" | "Interactive Tools" | "Creative & Media"
 *   featured: false,
 *   year: "2026",
 *   role: "Builder & Data Engineer",
 *   status: "Live", // "Live" | "Case study" | "Ongoing"
 *   domainLabel: "example.vercel.app",
 *   liveUrl: "https://example.vercel.app",
 *   repoUrl: "https://github.com/trivotrex/repo",
 *   previewType: "image",
 *   previewImage: {
 *     src: "/projects/example.png",
 *     alt: "Descriptive alt text",
 *   },
 *   summary: "Concise two-sentence overview of what it does and who it serves.",
 *   problem: "The concrete user or engineering problem solved.",
 *   architecture: "How the system, data model, and interface are structured.",
 *   highlights: ["First measurable highlight", "Second highlight"],
 *   stack: ["Next.js", "TypeScript", "Python"],
 *   impactNote: "Observed outcome or scope.",
 * }
 */

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): ProjectItem[] {
  return PROJECTS.filter((project) => project.featured);
}
