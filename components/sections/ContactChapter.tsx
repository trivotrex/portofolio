"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SITE_COPY } from "@/data/projects";
import { audioEngine } from "@/lib/audio";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { ScrambleText } from "@/components/hud/ScrambleText";
import type { ProjectItem } from "@/types/portfolio";

interface ContactChapterProps {
  archiveProjects: readonly ProjectItem[];
}

export function ContactChapter({ archiveProjects }: ContactChapterProps) {
  const { scrollTo } = useSmoothScroll();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    audioEngine.playClickConfirm();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: mailto link remains available
    }
  };

  return (
    <footer
      id="transmission"
      aria-label="Transmission — Contact and Links"
      className="pointer-events-none relative flex min-h-[85vh] items-center px-6 pb-24 pt-16 sm:px-10"
    >
      <div className="pointer-events-auto mx-auto w-full max-w-5xl border border-[var(--hairline)] bg-[var(--bg-surface)] p-6 backdrop-blur-md sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.12em] text-[var(--ink-telemetry)]">
          <span>05/05 // TRANSMISSION</span>
          <span className="text-[var(--signal-accent)]">
            {PROFILE.availability.toUpperCase()}
          </span>
        </div>

        <h2 className="mt-4 text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[var(--ink-primary)]">
          <ScrambleText text={SITE_COPY.contactHeading} as="span" />
        </h2>
        <p className="mt-2 max-w-xl text-[15px] leading-[1.6] text-[var(--ink-secondary)]">
          {SITE_COPY.contactSubhead}
        </p>

        {/* Primary Email & Action Strip */}
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            onClick={() => audioEngine.playClickConfirm()}
            onMouseEnter={() => audioEngine.playHoverTick()}
            className="inline-flex h-11 items-center gap-2 bg-[var(--ink-primary)] px-5 font-mono text-[12px] tracking-[0.06em] text-[var(--bg-canvas)] transition-opacity hover:opacity-88"
          >
            <span>{PROFILE.email}</span>
            <ArrowUpRight size={14} strokeWidth={1.5} />
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            onMouseEnter={() => audioEngine.playHoverTick()}
            className="inline-flex h-11 items-center gap-2 border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] px-4 font-mono text-[11px] tracking-[0.08em] text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? "COPIED TO CLIPBOARD" : "COPY EMAIL"}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playClickConfirm();
              scrollTo(0);
            }}
            onMouseEnter={() => audioEngine.playHoverTick()}
            className="ml-auto inline-flex h-11 items-center gap-2 border border-[var(--hairline)] px-4 font-mono text-[11px] tracking-[0.08em] text-[var(--ink-telemetry)] transition-colors hover:border-[var(--hairline-strong)] hover:text-[var(--ink-primary)]"
          >
            <ArrowUp size={13} strokeWidth={1.5} />
            <span>RETURN TO ORIGIN</span>
          </button>
        </div>

        {/* Network Endpoints + Archive Index */}
        <div className="mt-8 grid gap-6 border-t border-[var(--hairline)] pt-6 sm:grid-cols-2">
          <div>
            <p className="font-mono text-[10px] tracking-[0.12em] text-[var(--ink-telemetry)]">
              EXTERNAL ENDPOINTS
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {[
                { label: "GITHUB // trivotrex", href: PROFILE.links.github },
                { label: "LINKEDIN", href: PROFILE.links.linkedin },
                { label: "TRIVMUSE // PIANO", href: PROFILE.links.piano },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => audioEngine.playClickConfirm()}
                    onMouseEnter={() => audioEngine.playHoverTick()}
                    className="inline-flex items-center gap-1.5 border border-[var(--hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono text-[11px] text-[var(--ink-primary)] hover:border-[var(--ink-primary)]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={12} />
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/resume"
                  onClick={() => audioEngine.playClickConfirm()}
                  onMouseEnter={() => audioEngine.playHoverTick()}
                  className="inline-flex items-center gap-1.5 border border-[var(--hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono text-[11px] text-[var(--ink-primary)] hover:border-[var(--ink-primary)]"
                >
                  <span>PRINTABLE CV</span>
                  <ArrowUpRight size={12} />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] tracking-[0.12em] text-[var(--ink-telemetry)]">
              ARCHIVE CASE STUDIES
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {archiveProjects.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/projects/${item.slug}`}
                    onClick={() => audioEngine.playClickConfirm()}
                    onMouseEnter={() => audioEngine.playHoverTick()}
                    className="inline-flex items-center gap-1.5 border border-[var(--hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono text-[11px] text-[var(--ink-secondary)] hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]"
                  >
                    <span>
                      {`${item.index} // ${item.title}`}
                    </span>
                    <ArrowUpRight size={12} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
