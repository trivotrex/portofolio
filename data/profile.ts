import type { ProfileConfig } from "@/types/portfolio";

export const PROFILE: ProfileConfig = {
  name: "Nathaniel Bonafena",
  handle: "niel.dev",
  siteUrl: "https://niel.dev",
  location: "Surabaya, Indonesia",
  availability: "Open to engineering & data science roles",
  headline: "Building data-driven software and tactile interfaces",
  subhead:
    "Information Systems & Data Science student at Universitas Ciputra (Diamond Scholarship). I build full-stack web apps, geospatial tools, and interactive experiences shaped by classical piano craft.",
  email: "na.bonafena@gmail.com",
  education: {
    institution: "Universitas Ciputra",
    program: "Information Systems — Data Science",
    scholarship: "Diamond Scholarship (JUP)",
    detail:
      "Full merit scholarship in the School of Information Technology focusing on relational data modeling, applied analytics, and software systems.",
  },
  links: {
    github: "https://github.com/trivotrex",
    linkedin: "https://www.linkedin.com/in/nathaniel-bonafena-8b5874329/",
    piano: "https://linktr.ee/trivmuse",
  },
  aboutParagraphs: [
    "I study Information Systems specializing in Data Science at Universitas Ciputra under a Diamond Scholarship (JUP). Most of my engineering time goes into shipping full-stack Next.js applications, modeling relational schemas in Postgres/Supabase, and designing clear interfaces around real user workflows.",
    "Outside software, I practice classical piano repertoire and visual storytelling through trivmuse, alongside competitive volleyball. Musical study trains the same habits I rely on in engineering: structural clarity, steady tempo under pressure, and attention to the smallest phrasing detail.",
  ],
  capabilities: [
    {
      index: "01",
      title: "Frontend & UI engineering",
      description:
        "Component architecture, responsive layouts, and accessible interactive states built for clarity across desktop and mobile viewports.",
      items: [
        "Next.js (App Router)",
        "React & TypeScript",
        "Tailwind CSS",
        "Framer Motion",
        "Responsive & accessible UI",
        "Figma design systems",
        "HTML5 / CSS3",
      ],
    },
    {
      index: "02",
      title: "Backend, data & databases",
      description:
        "Relational schema design, authenticated workflows, query optimization, and analytical problem solving from prototype to deployment.",
      items: [
        "Supabase (Postgres, Auth, Storage)",
        "SQL & relational modeling",
        "Python & data analysis",
        "REST APIs & server actions",
        "C++ fundamentals",
        "Git & Vercel deployment",
      ],
    },
    {
      index: "03",
      title: "Geospatial, 3D & creative tech",
      description:
        "Spatial data visualization, scroll-driven camera transitions, tactile stationery mechanics, and browser audio synthesis.",
      items: [
        "Interactive 3D globe & map UI",
        "Geocoding & transit data viz",
        "Web Audio API & tactile physics",
        "Editorial typography",
        "Classical piano performance",
        "Visual storytelling",
      ],
    },
  ],
  achievements: [
    {
      id: "hackerrank-sql",
      title: "HackerRank SQL (Basic)",
      issuer: "HackerRank",
      year: "Verified",
      summary:
        "Completed HackerRank's SQL assessment covering relational filtering, multi-table joins, and aggregate querying.",
      imageSrc: "/assets/basicsql.png",
      imageAlt: "HackerRank Basic SQL assessment certificate",
    },
    {
      id: "accounting-semifinal",
      title: "National Accounting Competition Semi-Finalist",
      issuer: "National Competition",
      year: "Semi-Finalist",
      summary:
        "Advanced to the national semi-finals in competitive analytical accounting and structured case problem solving.",
      imageSrc: "/assets/semifinalraise.jpg",
      imageAlt: "National Accounting Competition semi-finalist photo",
    },
    {
      id: "isb-summer-camp",
      title: "ISB Summer Camp",
      issuer: "Universitas Ciputra",
      year: "Participant",
      summary:
        "Completed the Information Systems for Business intensive at Universitas Ciputra exploring systems thinking and product design.",
      imageSrc: "/assets/summercamp.jpg",
      imageAlt: "ISB Summer Camp at Universitas Ciputra",
    },
  ],
};
