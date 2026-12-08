import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { PROFILE } from "@/data/profile";

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin-wght-normal.woff2",
  weight: "300 700",
  style: "normal",
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  style: "normal",
  variable: "--font-code",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: {
    default: `${PROFILE.name} — Software Engineering, Data Science & Spatial WebGL`,
    template: `%s · ${PROFILE.name}`,
  },
  description: PROFILE.subhead,
  keywords: [
    "Nathaniel Bonafena",
    "niel.dev",
    "Data Science",
    "WebGL",
    "Three.js",
    "Full-Stack Engineer",
    "Next.js",
    "TypeScript",
    "Supabase",
    "SkillForge",
    "Waygo",
    "Universitas Ciputra",
  ],
  authors: [{ name: PROFILE.name }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PROFILE.siteUrl,
    siteName: PROFILE.handle,
    title: `${PROFILE.name} — Software Engineering, Data Science & Spatial WebGL`,
    description: PROFILE.subhead,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — Software Engineering, Data Science & Spatial WebGL`,
    description: PROFILE.subhead,
  },
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem("niel-spatial-theme");
    var theme = saved === "light" || saved === "dark" ? saved : "light";
    document.documentElement.dataset.theme = theme;
  } catch (e) {
    document.documentElement.dataset.theme = "light";
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[var(--ink-primary)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[var(--bg-canvas)]"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
