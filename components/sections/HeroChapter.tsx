"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowDownRight, ArrowUpRight, Award, Globe2 } from "lucide-react";
import { SITE_COPY } from "@/data/projects";
import { PROFILE } from "@/data/profile";
import { audioEngine } from "@/lib/audio";
import { subscribePreloaderComplete } from "@/lib/scroll";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { ScrambleText } from "@/components/hud/ScrambleText";

export function HeroChapter() {
  const { scrollTo } = useSmoothScroll();
  const lockupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = lockupRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const unsub = subscribePreloaderComplete(() => {
      gsap.fromTo(
        node,
        { y: 12, opacity: 0.78 },
        { y: 0, opacity: 1, duration: 0.72, ease: "expo.out", clearProps: "transform" }
      );
    });

    return () => {
      unsub();
      gsap.killTweensOf(node);
    };
  }, []);

  return (
    <section
      id="origin"
      aria-label="Origin — Introduction"
      className="pointer-events-none relative flex min-h-screen flex-col justify-between px-4 pb-16 pt-20 sm:px-8 lg:px-10"
    >
      {/* Upper 12-Col Asymmetric Split: Monumental Editorial Lockup + Live 3D Crystal Aperture */}
      <div className="mx-auto my-auto grid w-full max-w-7xl gap-8 py-4 lg:grid-cols-12 lg:items-center">
        <div
          ref={lockupRef}
          className="pointer-events-auto border border-[var(--hairline)] bg-[var(--bg-surface)] p-6 backdrop-blur-md sm:p-8 lg:col-span-7"
        >
          <h1 className="text-[clamp(2.7rem,5.4vw,4.7rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-[var(--ink-primary)]">
            <ScrambleText text={SITE_COPY.heroTitle} as="span" />
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="font-mono text-[12px] tracking-[0.04em] text-[var(--signal-accent)]">
              {SITE_COPY.heroRole}
            </span>
            <span className="hidden text-[var(--hairline-strong)] sm:inline">·</span>
            <span className="border border-[var(--hairline)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
              {PROFILE.education.institution} · {PROFILE.education.scholarship}
            </span>
          </div>

          <p className="mt-5 max-w-[56ch] text-[16px] leading-[1.64] text-[var(--ink-secondary)]">
            {SITE_COPY.heroStatement}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--hairline)] pt-5">
            <button
              type="button"
              onClick={() => {
                audioEngine.playClickConfirm();
                scrollTo("#works", { offset: -64 });
              }}
              onMouseEnter={() => audioEngine.playHoverTick()}
              className="inline-flex h-10 items-center gap-2 bg-[var(--ink-primary)] px-4 font-mono text-[11px] tracking-[0.06em] text-[var(--bg-canvas)] transition-opacity duration-200 hover:opacity-88"
            >
              <span>{SITE_COPY.heroCta}</span>
              <ArrowDownRight size={15} strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => {
                audioEngine.playClickConfirm();
                scrollTo("#credentials", { offset: -64 });
              }}
              onMouseEnter={() => audioEngine.playHoverTick()}
              className="inline-flex h-10 items-center gap-2 border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] px-4 font-mono text-[11px] tracking-[0.04em] text-[var(--ink-primary)] transition-colors duration-200 hover:border-[var(--ink-primary)]"
            >
              <Award size={15} strokeWidth={1.5} />
              <span>Credentials &amp; UC Roles</span>
            </button>

            <Link
              href="/resume"
              onClick={() => audioEngine.playClickConfirm()}
              onMouseEnter={() => audioEngine.playHoverTick()}
              className="inline-flex h-10 items-center gap-1.5 px-3 font-mono text-[11px] tracking-[0.04em] text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
            >
              <span>Resume / CV</span>
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </Link>
          </div>
        </div>

        {/* Right 5-Col Architectural Frame around Live 3D Crystal Polyhedron */}
        <div className="hidden min-h-[380px] flex-col justify-between border border-[var(--hairline)] p-4 lg:col-span-5 lg:flex">
          <div className="pointer-events-auto flex items-center justify-between border border-[var(--hairline)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-[10px] tracking-[0.1em] text-[var(--ink-secondary)] backdrop-blur-md">
            <span>SURABAYA · -7.26°S 112.75°E</span>
            <span className="text-[var(--signal-accent)]">WEBGL2 // 60FPS</span>
          </div>

          <div className="pointer-events-auto mt-auto flex items-center justify-between gap-4 border border-[var(--hairline)] bg-[var(--bg-surface)] px-4 py-3 backdrop-blur-md">
            <div className="min-w-0">
              <p className="font-mono text-[11px] font-medium text-[var(--ink-primary)]">
                Interactive 3D Exhibition
              </p>
              <p className="truncate font-mono text-[10px] text-[var(--ink-telemetry)]">
                Move cursor or scroll to traverse spline
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                audioEngine.playClickConfirm();
                scrollTo("#works", { offset: -64 });
              }}
              onMouseEnter={() => audioEngine.playHoverTick()}
              className="shrink-0 border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono text-[10px] text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
            >
              Enter Gallery ↓
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Full-Width 4-Column Live Launchpad Strip */}
      <div className="pointer-events-auto mx-auto grid w-full max-w-7xl grid-cols-1 divide-y divide-[var(--hairline)] border border-[var(--hairline)] bg-[var(--bg-surface)] backdrop-blur-md sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
        {[
          {
            code: "goWaygo",
            domain: "gowaygo.vercel.app",
            summary: "3D global public transit atlas & departure boards",
            target: "#work-waygo",
          },
          {
            code: "SkillForge",
            domain: "skillforge.my.id",
            summary: "Verified .ac.id campus squad & role matching",
            target: "#work-skillforge",
          },
          {
            code: "Unfoldly",
            domain: "unfoldly.vercel.app",
            summary: "Tactile digital letters, wax seals & QR keepsakes",
            target: "#work-unfoldly",
          },
          {
            code: "9 Credentials · 3 UC Roles",
            domain: "Google · IBM · HackerRank · RAISE",
            summary: "Verified badges & campus leadership exhibition",
            target: "#credentials",
          },
        ].map((item) => (
          <button
            key={item.code}
            type="button"
            onClick={() => {
              audioEngine.playClickConfirm();
              scrollTo(item.target, { offset: -72 });
            }}
            onMouseEnter={() => audioEngine.playHoverTick()}
            className="group flex flex-col items-start justify-between gap-2 p-4 text-left transition-colors duration-150 hover:bg-[var(--bg-elevated)]"
          >
            <div className="flex w-full items-center justify-between gap-2">
              <span className="text-[14px] font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">
                {item.code}
              </span>
              <Globe2
                size={14}
                strokeWidth={1.5}
                className="text-[var(--ink-telemetry)] transition-colors group-hover:text-[var(--signal-accent)]"
              />
            </div>
            <p className="text-[12px] leading-[1.45] text-[var(--ink-secondary)]">
              {item.summary}
            </p>
            <span className="font-mono text-[10px] tracking-[0.04em] text-[var(--signal-accent)]">
              {item.domain}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
