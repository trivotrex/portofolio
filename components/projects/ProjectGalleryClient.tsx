"use client";

import { useState } from "react";
import Image from "next/image";
import type { ProjectItem } from "@/types/portfolio";

function ArchitecturalSchematic({ project }: { project: ProjectItem }) {
  return (
    <div className="spatial-hairline-grid relative flex h-full w-full flex-col justify-between bg-[var(--bg-elevated)] p-6">
      <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.12em] text-[var(--ink-telemetry)]">
        <span>{project.artifact?.telemetryCode ?? project.index}</span>
        <span className="text-[var(--signal-accent)]">{project.domainLabel}</span>
      </div>

      <svg
        viewBox="0 0 640 260"
        fill="none"
        className="mx-auto my-auto h-[64%] w-full max-w-lg text-[var(--ink-primary)]"
      >
        {project.previewType === "waygo-atlas" && (
          <>
            <circle cx="320" cy="130" r="96" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45" />
            <ellipse cx="320" cy="130" rx="96" ry="38" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.35" />
            <ellipse cx="320" cy="130" rx="38" ry="96" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.35" />
            <path d="M235 110 C 290 35, 360 35, 405 118" stroke="var(--signal-accent)" strokeWidth="1.75" />
            <path d="M248 162 C 305 195, 365 182, 398 135" stroke="var(--signal-accent)" strokeWidth="1.5" strokeDasharray="5 4" />
            <circle cx="235" cy="110" r="4" fill="var(--signal-accent)" />
            <circle cx="405" cy="118" r="4" fill="var(--signal-accent)" />
            <circle cx="248" cy="162" r="4" fill="currentColor" />
          </>
        )}

        {project.previewType === "data-topology" && (
          <>
            <path d="M90 190 L220 120 L340 165 L440 70 L550 185" stroke="var(--signal-accent)" strokeWidth="1.75" />
            <path d="M90 210 L220 155 L340 185 L440 110 L550 205" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45" />
            <path d="M90 230 L220 190 L340 210 L440 150 L550 225" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.28" />
            <circle cx="220" cy="120" r="4" fill="var(--signal-accent)" />
            <circle cx="440" cy="70" r="5" fill="var(--signal-accent)" />
          </>
        )}

        {project.previewType === "piano-media" && (
          <>
            <line x1="60" y1="130" x2="580" y2="130" stroke="currentColor" strokeOpacity="0.25" />
            <path d="M60 130 Q 140 40, 220 130 T 380 130 T 540 130" stroke="var(--signal-accent)" strokeWidth="1.75" />
            <path d="M60 130 Q 125 200, 190 130 T 320 130 T 450 130 T 580 130" stroke="currentColor" strokeWidth="1" strokeOpacity="0.55" />
          </>
        )}
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.1em] text-[var(--ink-telemetry)]">
        <span>{project.title.toUpperCase()}</span>
        <span>{project.stack.slice(0, 3).join(" · ")}</span>
      </div>
    </div>
  );
}

export function ProjectGalleryClient({ project }: { project: ProjectItem }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const images =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : project.previewImage
        ? [project.previewImage]
        : [];

  const activeImage = images[activeIndex] ?? images[0];

  return (
    <div className="overflow-hidden border border-[var(--hairline)] bg-[var(--bg-surface)]">
      <div className="relative aspect-[16/9] w-full bg-[var(--bg-elevated)]">
        {project.previewType !== "image" ? (
          <ArchitecturalSchematic project={project} />
        ) : activeImage ? (
          <Image
            src={activeImage.src}
            alt={activeImage.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-contain bg-[var(--bg-elevated)]"
          />
        ) : null}
      </div>

      {activeImage?.caption && (
        <p className="border-t border-[var(--hairline)] px-5 py-3 font-mono text-[12px] text-[var(--ink-telemetry)]">
          {activeImage.caption}
        </p>
      )}

      {images.length > 1 && (
        <div className="flex flex-wrap gap-2 border-t border-[var(--hairline)] bg-[var(--bg-surface)] p-3">
          {images.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`border px-3 py-1.5 font-mono text-[11px] tabular-nums transition-colors ${
                idx === activeIndex
                  ? "border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-canvas)]"
                  : "border-[var(--hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              {`SCREEN 0${idx + 1}`}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
