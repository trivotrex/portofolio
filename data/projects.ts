import type {
  ChapterMeta,
  PianoChordVoicing,
  ProjectCategory,
  ProjectItem,
  SiteCopyConfig,
} from "@/types/portfolio";

export const PROJECT_CATEGORIES: readonly ("All" | ProjectCategory)[] = [
  "All",
  "Geospatial & 3D",
  "Full-Stack",
  "Data Science",
  "Interactive Tools",
  "Creative & Media",
] as const;

export const CHAPTERS: readonly ChapterMeta[] = [
  {
    id: "origin",
    index: 0,
    indexLabel: "01/06",
    code: "ORIGIN",
    title: "Nathaniel Bonafena",
    scrollStart: 0.0,
    scrollEnd: 0.1,
    scrollTarget: 0.0,
  },
  {
    id: "works",
    index: 1,
    indexLabel: "02/06",
    code: "WORKS",
    title: "Shipped Works",
    scrollStart: 0.1,
    scrollEnd: 0.44,
    scrollTarget: 0.14,
  },
  {
    id: "architecture",
    index: 2,
    indexLabel: "03/06",
    code: "ARCHITECTURE",
    title: "Engineering + Data",
    scrollStart: 0.44,
    scrollEnd: 0.56,
    scrollTarget: 0.48,
  },
  {
    id: "credentials",
    index: 3,
    indexLabel: "04/06",
    code: "CREDENTIALS",
    title: "Awards & UC Roles",
    scrollStart: 0.56,
    scrollEnd: 0.77,
    scrollTarget: 0.62,
  },
  {
    id: "harmonics",
    index: 4,
    indexLabel: "05/06",
    code: "HARMONICS",
    title: "Beyond Code",
    scrollStart: 0.77,
    scrollEnd: 0.9,
    scrollTarget: 0.82,
  },
  {
    id: "transmission",
    index: 5,
    indexLabel: "06/06",
    code: "TRANSMISSION",
    title: "Direct Contact",
    scrollStart: 0.9,
    scrollEnd: 1.0,
    scrollTarget: 0.98,
  },
] as const;

export const SITE_COPY: SiteCopyConfig = {
  brandMark: "NATHANIEL BONAFENA // DEV + DATA",
  heroTitle: "Nathaniel Bonafena",
  heroRole: "Software Engineering · Data Science · Spatial WebGL",
  heroStatement:
    "Architecting full-stack Next.js platforms, relational PostgreSQL systems, and interactive 3D WebGL products from Surabaya.",
  heroCta: "Explore Live Works",
  architectureHeading: "Engineered precision from schema to viewport",
  architectureThesis:
    "Information Systems & Data Science scholar at Universitas Ciputra (Diamond Scholarship). I design end-to-end systems where PostgreSQL integrity, analytical modeling, and 60fps spatial interfaces operate as a single calibrated instrument.",
  worksHeading: "Shipped Websites & Spatial Systems",
  worksSubhead:
    "Live production applications, 3D WebGL instrumentation, and product case studies engineered end to end.",
  credentialsHeading: "Verified Credentials, Honors & UC Leadership",
  credentialsSubhead:
    "Industry certifications from Google for Education, IBM SkillsBuild (Credly), HackerRank SQL, national accounting finals, and Universitas Ciputra committees.",
  pianoHeading: "Beyond Code — Data Meets Classical Piano",
  pianoTagline: "Harmonic Structure · Acoustic Phrasing · Standing Waves",
  pianoDescription:
    "Classical piano study trains the same discipline as statistical modeling and systems engineering: voicing clarity across concurrent lines, temporal control under load, and sensitivity to harmonic proportion. Move across the wave plane or trigger a 4-note chord arpeggio to inspect live interference geometry.",
  contactHeading: "Initiate Transmission",
  contactSubhead:
    "Available for software engineering, data science, and creative technology roles or collaborations.",
};

export const PIANO_CHORDS: readonly PianoChordVoicing[] = [
  {
    id: "cmaj9",
    name: "C Major 9",
    notation: "Cmaj9",
    character: "Open crystalline fifths & suspended ninth",
    notes: ["C4", "G4", "B4", "D5"],
    frequencies: [261.63, 392.0, 493.88, 587.33],
    ratios: [1.0, 1.498, 1.888, 2.245],
  },
  {
    id: "am9",
    name: "A Minor 9",
    notation: "Am9",
    character: "Nocturnal contrapuntal voicing",
    notes: ["A3", "E4", "G4", "B4"],
    frequencies: [220.0, 329.63, 392.0, 493.88],
    ratios: [1.0, 1.498, 1.782, 2.245],
  },
  {
    id: "fmaj7-sharp11",
    name: "F Lydian",
    notation: "Fmaj7#11",
    character: "Impressionist upper-partial shimmer",
    notes: ["F3", "C4", "E4", "B4"],
    frequencies: [174.61, 261.63, 329.63, 493.88],
    ratios: [1.0, 1.498, 1.888, 2.828],
  },
  {
    id: "d9sus",
    name: "D9 Dominant",
    notation: "D9",
    character: "Warm resonant resolution vector",
    notes: ["D3", "A3", "D4", "F#4"],
    frequencies: [146.83, 220.0, 293.66, 369.99],
    ratios: [1.0, 1.498, 2.0, 2.52],
  },
] as const;

/**
 * FLAGSHIP_PROJECTS
 * Edit copy, links, stack tags, and telemetry metrics here without touching WebGL code.
 * Each flagship entry binds to its 3D artifact along the camera spline via `artifact.kind`.
 */
export const FLAGSHIP_PROJECTS: ProjectItem[] = [
  {
    slug: "waygo",
    index: "01",
    title: "goWaygo",
    subtitle: "3D Global Public Transit Atlas",
    category: "Geospatial & 3D",
    featured: true,
    year: "2026",
    role: "Creator & Creative Technologist",
    status: "Live",
    domainLabel: "gowaygo.vercel.app",
    liveUrl: "https://gowaygo.vercel.app",
    liveTagline:
      "Explore public transit routes, stops, and live departure boards worldwide",
    featurePills: [
      "OpenFreeMap 3D Globe",
      "Clouds / Earth Descent",
      "⌘K Station Search",
      "7 Preset Cities & Regions",
    ],
    previewType: "image",
    previewImage: {
      src: "/projects/waygo.png",
      alt: "goWaygo 3D global public transit atlas showing the live OpenFreeMap 3D globe and quick-jump controls",
      caption:
        "Live OpenFreeMap / OpenMapTiles 3D globe with ⌘K global station search, Live motion, and Clouds/Earth transitions.",
    },
    artifact: {
      kind: "waygo-globe",
      telemetryCode: "ART-01 // TRANSIT_ATLAS",
      worldPosition: [1.65, -6.2, -12.0],
      cameraFocusPosition: [0.1, -5.85, -8.4],
      cameraFocusTarget: [1.45, -6.2, -12.0],
      scrollAnchor: 0.2,
      stationAlign: "left",
      metrics: [
        { label: "Render Loop", value: "60fps WebGL" },
        { label: "Camera", value: "Clouds / Earth" },
        { label: "Preset Cities", value: "7 Global Hubs" },
      ],
    },
    summary:
      "3D global public transit atlas built with Next.js and OpenFreeMap tiles—combining cinematic cloud-to-earth orbital descent, ⌘K geocoding search, corridor routing layers, and live departure boards.",
    problem:
      "Urban transit networks are fragmented across isolated city apps and flat static PDFs, obscuring cross-city network geometry, corridor transfers, and fare structures.",
    architecture:
      "Coupled a WebGL 3D globe renderer powered by OpenFreeMap / OpenMapTiles with smooth Clouds-to-Earth descent transitions, ⌘K geocoding lookup, and structured transit corridor layers synchronized with viewport state.",
    highlights: [
      "Cinematic 3D Clouds-to-Earth orbital descent animations across metropolitan corridors",
      "Instant ⌘K station & city search alongside Locate Near Me geolocation and 7 quick-jump hubs",
      "Live motion toggle, 3D vector relief, and structured departure/fare telemetry panels",
      "Globally deployed on Vercel with responsive desktop pointer and touch controls",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "WebGL / 3D Globe",
      "OpenFreeMap Tiles",
      "Tailwind CSS",
      "Vercel",
    ],
    impactNote:
      "Translates complex multi-city urban rail topology and departure telemetry into an immediate spatial atlas.",
  },
  {
    slug: "skillforge",
    index: "02",
    title: "SkillForge",
    subtitle: "Campus Organization & Competition Recruitment Platform",
    category: "Full-Stack",
    featured: true,
    year: "2026",
    role: "Creator & Full-Stack Engineer",
    status: "Live",
    domainLabel: "skillforge.my.id",
    liveUrl: "https://skillforge.my.id",
    liveTagline: "Behind every great campus event is its crew.",
    featurePills: [
      ".ac.id / .edu 6-Digit OTP",
      "5 Track Filters (FE · BE · UI/UX · AI/Data · Biz)",
      "Live Role Fit Simulator",
      "EN/ID · UU PDP Compliance",
    ],
    previewType: "image",
    previewImage: {
      src: "/projects/skillforge.png",
      alt: "SkillForge live web application showing verified campus recruitment and open roles",
      caption:
        "Live campus recruitment platform with stacked role cards, .ac.id/.edu OTP verification, and track filtering.",
    },
    artifact: {
      kind: "skillforge-nodes",
      telemetryCode: "ART-02 // MATCH_TOPOLOGY",
      worldPosition: [-1.75, -9.0, -18.5],
      cameraFocusPosition: [-0.1, -8.65, -14.9],
      cameraFocusTarget: [-1.55, -9.0, -18.5],
      scrollAnchor: 0.31,
      stationAlign: "right",
      metrics: [
        { label: "Backend", value: "Supabase Postgres" },
        { label: "Auth Gate", value: ".ac.id / .edu OTP" },
        { label: "Pitch Fit", value: "< 30s Scoring" },
      ],
    },
    summary:
      "Full-stack campus recruitment platform built on Next.js, Supabase, and Vercel—connecting verified student builders across committees, startups, and competition squads by measurable skill fit.",
    problem:
      "University builders struggle to recruit reliable cross-disciplinary teammates for hackathons, student startups, and campus organizations because generic social feeds lack verified credentials and structured role matching.",
    architecture:
      "Architected on Next.js App Router and TypeScript backed by Supabase Postgres, Auth, and Storage. Campus identity is enforced via 6-digit .ac.id/.edu OTP verification while relational queries compute real-time skill-fit scores across bilingual EN/ID tracks.",
    highlights: [
      "Interactive live role-fit simulator scoring candidate-to-team compatibility in under 30 seconds",
      "Verified .ac.id and .edu campus email 6-digit OTP onboarding with peer-vouched skill tags",
      "Searchable multi-track board covering Frontend, Backend, UI/UX, AI/Data, and Business roles",
      "Private shortlisted squad chat and UU PDP / UU ITE aligned privacy controls deployed on Vercel",
    ],
    stack: [
      "Next.js (App Router)",
      "TypeScript",
      "Supabase Postgres",
      "Supabase Auth & Storage",
      "Tailwind CSS",
      "Vercel",
    ],
    impactNote:
      "Built at Universitas Ciputra with multi-campus expansion across UI, ITB, UGM, BINUS, UB, and ITS.",
  },
  {
    /* PROJECT 03 — DATA SCIENCE / ANALYTICS SHOWCASE: Edit title, URLs, and metrics freely here */
    slug: "data-topology-engine",
    index: "03",
    title: "Spatial Demand & Cohort Topology",
    subtitle: "Interactive Statistical & Relational Data Modeling Showcase",
    category: "Data Science",
    featured: true,
    year: "2026",
    role: "Data Scientist & Systems Architect",
    status: "Case study",
    domainLabel: "analytics // python + sql",
    repoUrl: "https://github.com/trivotrex",
    liveTagline:
      "Continuous 3D Gaussian KDE density & PostgreSQL window-cohort telemetry",
    featurePills: [
      "PostgreSQL CTEs & Window Functions",
      "Python Pandas + Scikit-learn",
      "GLSL Isoline Heightfield",
      "4,096 Live Vertices",
    ],
    previewType: "data-topology",
    artifact: {
      kind: "data-topology",
      telemetryCode: "ART-03 // DATA_TOPOLOGY",
      worldPosition: [1.7, -11.6, -24.8],
      cameraFocusPosition: [0.1, -11.2, -21.1],
      cameraFocusTarget: [1.5, -11.6, -24.8],
      scrollAnchor: 0.42,
      stationAlign: "left",
      metrics: [
        { label: "Pipeline", value: "Python + SQL" },
        { label: "Modeling", value: "Multi-Modal KDE" },
        { label: "Surface", value: "4,096 Vertices" },
      ],
    },
    summary:
      "Applied data science and statistical modeling framework translating multi-dimensional SQL event logs and Python regression pipelines into continuous 3D density topology and contour surfaces.",
    problem:
      "Tabular aggregations and static 2D bar charts routinely mask multi-variate interaction peaks, seasonal drift, and cohort clustering anomalies inside relational datasets.",
    architecture:
      "Combines PostgreSQL window-function ETL aggregations with Python statistical modeling (pandas, scikit-learn clustering, and kernel density estimation). Normalized spatial surface tensors feed directly into an interactive GLSL height-field and point-cloud mesh for real-time gradient inspection.",
    highlights: [
      "Normalized SQL feature extraction using CTEs, rolling window cohorts, and indexed materialized views",
      "Python statistical modeling pipeline evaluating Gaussian mixture clusters and residual variance",
      "Anti-aliased GLSL elevation isoline shader synchronized with live 3D sample point clouds",
      "Modular schema mapping ready to ingest live CSV/Postgres analytical exports",
    ],
    stack: [
      "Python",
      "SQL (PostgreSQL)",
      "Statistical Modeling",
      "Pandas / Scikit-learn",
      "GLSL Topology Shaders",
      "TypeScript",
    ],
    impactNote:
      "Demonstrates end-to-end analytical rigor—bridging relational database engineering, statistical modeling, and high-frequency spatial visualization.",
  },
];

export const ARCHIVE_PROJECTS: ProjectItem[] = [
  {
    slug: "unfoldly",
    index: "04",
    title: "Unfoldly",
    subtitle: "Interactive Digital Letters & Keepsake Studio",
    category: "Interactive Tools",
    featured: true,
    year: "2026",
    role: "Creator & Product Engineer",
    status: "Live",
    domainLabel: "unfoldly.vercel.app",
    liveUrl: "https://unfoldly.vercel.app",
    liveTagline: "Letters folded with warmth, opened in motion.",
    featurePills: [
      "14 Handcrafted Themes across 6 Occasions",
      "4 Unboxing Physics (Wax · Foil · Ribbon · Balloon)",
      "2 Playable Mini-Games",
      "Bayar.gg QRIS · Rp 0 1st Letter",
    ],
    previewType: "image",
    previewImage: {
      src: "/projects/unfoldly.png",
      alt: "Unfoldly interactive digital stationery studio showing the tactile crimson wax seal envelope",
      caption:
        "Interactive wax seal envelope preview, 14 handcrafted themes, and keepsake studio workflow.",
    },
    summary:
      "Interactive digital stationery and keepsake studio where senders craft customizable letters with crimson wax seals, scratch foil, up to 5 Polaroid memories, ambient audio, printable QR cards, and playable mini-games.",
    problem:
      "Digital messages and greeting cards feel disposable compared to physical stationery, yet physical letters cannot carry synchronized ambient audio, interactive reveals, or instant mobile sharing.",
    architecture:
      "Structured as a modular studio editor and zero-app recipient viewer on Next.js and Vercel. Senders pick from 14 themes across 6 occasions, attach up to 5 captioned Polaroid frames, ambient music, voice notes, or secret-question locks, and share via WhatsApp or high-res QR cards—with Bayar.gg checkout (QRIS, GoPay, OVO, DANA, Virtual Account).",
    highlights: [
      "14 themes (12 core free + 2 playable mini-game keepsakes: Constellation Connect & Memory Match)",
      "Four tactile unboxing mechanics: crimson wax seal, metallic scratch foil, gift ribbon, and balloon pop",
      "Up to 5 captioned Polaroid memories, voice notes, countdown locks, and high-res printable QR cards",
      "Pay-per-letter (Rp 0 first letter, Rp 5.000 extra) via Bayar.gg supporting QRIS and Indonesian e-wallets",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Bayar.gg Checkout",
      "Vercel",
    ],
    impactNote:
      "Zero-install mobile recipient experience combining editorial stationery craft with interactive browser micro-experiences.",
  },
  {
    slug: "facebook-mobile-ui",
    index: "05",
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
      caption:
        "Full 8-screen component system overview: Login, Home Feed, Marketplace, Menu, and Profile tabs.",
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
    index: "06",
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
      "Sustained repertoire practice and recording workflows published via trivmuse, directly informing the procedural Web Audio harmonic synthesizer and GLSL standing-wave visualizer in this portfolio.",
    highlights: [
      "Classical repertoire study emphasizing dynamic control, voicing, and temporal pacing",
      "Visual storytelling and performance clips curated through trivmuse",
      "Direct inspiration for custom Web Audio harmonic synthesis and 60fps spatial motion",
    ],
    stack: [
      "Classical Piano",
      "Acoustic Performance",
      "Web Audio API",
      "GLSL Harmonics",
    ],
    impactNote:
      "Bridges artistic discipline with software engineering through deliberate rhythm and tactile detail.",
  },
];

export const SHOWCASE_WEBSITES: readonly ProjectItem[] = [
  FLAGSHIP_PROJECTS[0],
  FLAGSHIP_PROJECTS[1],
  ARCHIVE_PROJECTS[0],
  FLAGSHIP_PROJECTS[2],
];

export const PROJECTS: ProjectItem[] = [
  ...FLAGSHIP_PROJECTS,
  ...ARCHIVE_PROJECTS,
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getFlagshipProjects(): ProjectItem[] {
  return FLAGSHIP_PROJECTS;
}

export function getArchiveProjects(): ProjectItem[] {
  return ARCHIVE_PROJECTS;
}
