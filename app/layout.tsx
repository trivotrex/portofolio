import type { Metadata } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { PortfolioShellEffects } from "@/components/effects/PortfolioShellEffects";
import { PROFILE } from "@/data/profile";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: {
    default: `${PROFILE.name} — Data Science, Full-Stack & Creative Tech`,
    template: `%s · ${PROFILE.name}`,
  },
  description: PROFILE.subhead,
  keywords: [
    "Nathaniel Bonafena",
    "niel.dev",
    "Data Science",
    "Full-Stack Engineer",
    "Next.js",
    "TypeScript",
    "Supabase",
    "SkillForge",
    "Waygo",
    "Unfoldly",
    "Universitas Ciputra",
    "UCDC",
    "UCIC",
  ],
  authors: [{ name: PROFILE.name }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PROFILE.siteUrl,
    siteName: PROFILE.handle,
    title: `${PROFILE.name} — Data Science, Full-Stack & Creative Tech`,
    description: PROFILE.subhead,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — Data Science, Full-Stack & Creative Tech`,
    description: PROFILE.subhead,
  },
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem("niel-theme");
    var theme = saved === "light" || saved === "dark" ? saved : "dark";
    document.documentElement.dataset.theme = theme;
  } catch (e) {
    document.documentElement.dataset.theme = "dark";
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
      data-theme="dark"
      suppressHydrationWarning
      className={`${instrumentSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[8px] focus:bg-[var(--text-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--bg-page)]"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <MotionProvider>
            <SmoothScrollProvider>
              <PortfolioShellEffects>{children}</PortfolioShellEffects>
            </SmoothScrollProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
