"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_COPY } from "@/data/projects";
import { audioEngine } from "@/lib/audio";
import { useTheme } from "@/components/providers/ThemeProvider";

interface SubpageHeaderProps {
  backHref?: string;
  backLabel?: string;
}

export function SubpageHeader({
  backHref = "/",
  backLabel = "RETURN TO SPATIAL SCENE",
}: SubpageHeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    setSoundEnabled(audioEngine.isEnabled());
    return audioEngine.subscribe(setSoundEnabled);
  }, []);

  return (
    <header className="no-print sticky top-0 z-30 border-b border-[var(--hairline)] bg-[var(--bg-surface)] backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link
          href={backHref}
          onClick={() => audioEngine.playClickConfirm()}
          onMouseEnter={() => audioEngine.playHoverTick()}
          className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.1em] text-[var(--ink-primary)] transition-colors hover:text-[var(--signal-accent)]"
        >
          <ArrowLeft size={14} strokeWidth={1.5} />
          <span>{backLabel}</span>
        </Link>

        <div className="flex items-center gap-2">
          <span className="hidden font-mono text-[10px] tracking-[0.12em] text-[var(--ink-telemetry)] md:inline">
            {SITE_COPY.brandMark}
          </span>
          <button
            type="button"
            onClick={() => audioEngine.toggle()}
            className="border border-[var(--hairline)] px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-[var(--ink-primary)]"
          >
            [SOUND: {soundEnabled ? "ON" : "OFF"}]
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="border border-[var(--hairline)] px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-[var(--ink-telemetry)] hover:text-[var(--ink-primary)]"
          >
            [{theme === "light" ? "FROST" : "OBSIDIAN"}]
          </button>
        </div>
      </div>
    </header>
  );
}
