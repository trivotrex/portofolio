"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS, SITE_COPY } from "@/data/projects";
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

  const liveWebsites = PROJECTS.filter((p) => Boolean(p.liveUrl)).slice(0, 3);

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
      className="pointer-events-none relative scroll-mt-16 px-4 pb-24 pt-12 sm:px-8 lg:px-10"
    >
      <div className="pointer-events-auto mx-auto w-full max-w-7xl border border-[var(--hairline)] bg-[var(--bg-surface)] p-6 backdrop-blur-md sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline)] pb-6">
          <div>
            <h2 className="text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-[var(--ink-primary)]">
              <ScrambleText text={SITE_COPY.contactHeading} as="span" />
            </h2>
            <p className="mt-2 max-w-xl text-[15px] leading-[1.6] text-[var(--ink-secondary)]">
              {SITE_COPY.contactSubhead}
            </p>
          </div>

          <span className="border border-[var(--hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono text-[11px] text-[var(--signal-accent)]">
            06/06 · {PROFILE.availability}
          </span>
        </div>

        {/* Primary Email & Action Strip */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            onClick={() => audioEngine.playClickConfirm()}
            onMouseEnter={() => audioEngine.playHoverTick()}
            className="inline-flex h-11 items-center gap-2 bg-[var(--ink-primary)] px-5 font-mono text-[12px] tracking-[0.04em] text-[var(--bg-canvas)] transition-opacity hover:opacity-88"
          >
            <span>{PROFILE.email}</span>
            <ArrowUpRight size={14} strokeWidth={1.5} />
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            onMouseEnter={() => audioEngine.playHoverTick()}
            className="inline-flex h-11 items-center gap-2 border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] px-4 font-mono text-[11px] text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
          >
            {copied ? <Check size={14} strokeWidth={1.5} /> : <Copy size={14} strokeWidth={1.5} />}
            <span>{copied ? "Copied to clipboard" : "Copy email"}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playClickConfirm();
              scrollTo(0);
            }}
            onMouseEnter={() => audioEngine.playHoverTick()}
            className="ml-auto inline-flex h-11 items-center gap-2 border border-[var(--hairline)] px-4 font-mono text-[11px] text-[var(--ink-telemetry)] transition-colors hover:border-[var(--hairline-strong)] hover:text-[var(--ink-primary)]"
          >
            <ArrowUp size={13} strokeWidth={1.5} />
            <span>Return to Origin</span>
          </button>
        </div>

        {/* 3-Column Ecosystem Directory */}
        <div className="mt-8 grid gap-6 border-t border-[var(--hairline)] pt-6 md:grid-cols-3">
          <div>
            <p className="font-mono text-[11px] text-[var(--ink-telemetry)]">
              Live Deployed Websites
            </p>
            <ul className="mt-3 space-y-2">
              {liveWebsites.map((site) => (
                <li key={site.slug}>
                  <a
                    href={site.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => audioEngine.playClickConfirm()}
                    onMouseEnter={() => audioEngine.playHoverTick()}
                    className="flex items-center justify-between border border-[var(--hairline)] bg-[var(--bg-elevated)] px-3 py-2 font-mono text-[11px] text-[var(--ink-primary)] hover:border-[var(--ink-primary)]"
                  >
                    <span>{site.title}</span>
                    <span className="inline-flex items-center gap-1 text-[var(--signal-accent)]">
                      <span>{site.domainLabel}</span>
                      <ArrowUpRight size={12} strokeWidth={1.5} />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] text-[var(--ink-telemetry)]">
              Profiles &amp; Printable CV
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {[
                { label: "GitHub · trivotrex", href: PROFILE.links.github },
                { label: "LinkedIn", href: PROFILE.links.linkedin },
                { label: "trivmuse · Piano", href: PROFILE.links.piano },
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
                    <ArrowUpRight size={12} strokeWidth={1.5} />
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
                  <span>Printable CV</span>
                  <ArrowUpRight size={12} strokeWidth={1.5} />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] text-[var(--ink-telemetry)]">
              Archive &amp; Case Studies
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
                    <span>{`${item.index} · ${item.title}`}</span>
                    <ArrowUpRight size={12} strokeWidth={1.5} />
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
