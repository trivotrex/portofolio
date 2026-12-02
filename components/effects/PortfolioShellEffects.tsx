"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Award,
  Briefcase,
  FileText,
  Home,
  Moon,
  Music2,
  Sun,
  Users,
  Volume2,
  VolumeX,
} from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import ClickSpark from "@/components/reactbits/ClickSpark";
import Dock, { type DockItemData } from "@/components/reactbits/Dock";
import { useTheme } from "@/components/providers/ThemeProvider";

const SECTION_IDS = [
  "top",
  "work",
  "capabilities",
  "leadership",
  "credentials",
  "about",
  "contact",
] as const;

export function PortfolioShellEffects({
  children,
}: {
  children: React.ReactNode;
}) {
  const { theme, toggleTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const pathname = usePathname();
  const router = useRouter();
  const [activeSection, setActiveSection] = useState<string>("top");
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const chimeCtxRef = useRef<AudioContext | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    return () => {
      if (chimeCtxRef.current && chimeCtxRef.current.state !== "closed") {
        void chimeCtxRef.current.close();
      }
    };
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const elements = SECTION_IDS.map((id) =>
      id === "top" ? document.body : document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target === document.body ? "top" : entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 }
    );

    for (const el of elements) {
      if (el !== document.body) {
        observer.observe(el);
      }
    }

    const onScrollTop = () => {
      if (window.scrollY < 220) {
        setActiveSection("top");
      }
    };
    window.addEventListener("scroll", onScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollTop);
    };
  }, [pathname]);

  const playChime = useCallback(
    (freq = 523.25) => {
      if (!soundEnabled || typeof window === "undefined") return;
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;
      if (!chimeCtxRef.current) {
        chimeCtxRef.current = new AudioCtx();
      }
      const ctx = chimeCtxRef.current;
      if (ctx.state === "suspended") {
        void ctx.resume();
      }
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.06, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.38);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.4);
    },
    [soundEnabled]
  );

  const navigateToSection = useCallback(
    (hash: string, freq: number) => {
      playChime(freq);
      if (pathname !== "/") {
        router.push(hash ? `/#${hash}` : "/");
        return;
      }
      if (!hash) {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
        return;
      }
      const el = document.getElementById(hash);
      if (el) {
        el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
      }
    },
    [pathname, playChime, prefersReducedMotion, router]
  );

  const toggleAudioChime = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next && typeof window !== "undefined") {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (AudioCtx) {
          if (!chimeCtxRef.current) chimeCtxRef.current = new AudioCtx();
          const ctx = chimeCtxRef.current;
          if (ctx.state === "suspended") void ctx.resume();
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(659.25, now);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.07, now + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.42);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.45);
        }
      }
      return next;
    });
  }, []);

  const dockItems: DockItemData[] = [
    {
      icon: <Home size={16} strokeWidth={1.5} />,
      label: "Top",
      active: pathname === "/" && activeSection === "top",
      onClick: () => navigateToSection("", 523.25),
    },
    {
      icon: <Briefcase size={16} strokeWidth={1.5} />,
      label: "Work",
      active: pathname === "/" && activeSection === "work",
      onClick: () => navigateToSection("work", 587.33),
    },
    {
      icon: <Users size={16} strokeWidth={1.5} />,
      label: "UC Leadership",
      active: pathname === "/" && activeSection === "leadership",
      onClick: () => navigateToSection("leadership", 659.25),
    },
    {
      icon: <Award size={16} strokeWidth={1.5} />,
      label: "Credentials",
      active: pathname === "/" && activeSection === "credentials",
      onClick: () => navigateToSection("credentials", 698.46),
    },
    {
      icon: <Music2 size={16} strokeWidth={1.5} />,
      label: "Piano Studio",
      active: pathname === "/" && activeSection === "about",
      onClick: () => navigateToSection("about", 783.99),
    },
    {
      icon: <FileText size={16} strokeWidth={1.5} />,
      label: "Resume",
      active: pathname === "/resume",
      onClick: () => {
        playChime(880);
        router.push("/resume");
      },
      separator: true,
    },
    {
      icon: soundEnabled ? (
        <Volume2 size={16} strokeWidth={1.5} />
      ) : (
        <VolumeX size={16} strokeWidth={1.5} />
      ),
      label: soundEnabled ? "Mute chime" : "Enable acoustic chime",
      active: soundEnabled,
      onClick: toggleAudioChime,
    },
    {
      icon: theme === "dark" ? (
        <Sun size={16} strokeWidth={1.5} />
      ) : (
        <Moon size={16} strokeWidth={1.5} />
      ),
      label: theme === "dark" ? "Light mode" : "Dark mode",
      onClick: () => {
        playChime(987.77);
        toggleTheme();
      },
    },
  ];

  return (
    <ClickSpark
      sparkColor={theme === "dark" ? "#d49b54" : "#9a631f"}
      sparkSize={10}
      sparkRadius={18}
      sparkCount={8}
      sparkWidth={1.5}
      duration={360}
      disabled={prefersReducedMotion}
    >
      {/* Top Harmonic Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="no-print pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[var(--accent)]"
      />

      {children}

      {/* Desktop Studio Navigation Dock */}
      <div className="no-print hidden md:block">
        <Dock
          items={dockItems}
          position="bottom"
          theme={theme}
          baseItemSize={40}
          magnification={54}
          distance={140}
          panelHeight={56}
          gap={8}
          roundness={0.32}
          bounce={false}
          showIndicators
          accentColor={theme === "dark" ? "#d49b54" : "#9a631f"}
          className="!border-[var(--border-strong)] !bg-[var(--bg-card)]/90 !backdrop-blur-md"
        />
      </div>
    </ClickSpark>
  );
}
