"use client";

import { useState } from "react";
import Image from "next/image";
import type { ProjectItem } from "@/types/portfolio";
import { WaygoAtlasPreview } from "@/components/projects/WaygoAtlasPreview";
import { PianoMediaPreview } from "@/components/projects/PianoMediaPreview";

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
    <div className="overflow-hidden rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] shadow-[var(--shadow-floating)]">
      <div className="relative aspect-[16/9] w-full bg-[var(--bg-deep)]">
        {project.previewType === "waygo-atlas" ? (
          <WaygoAtlasPreview />
        ) : project.previewType === "piano-media" ? (
          <PianoMediaPreview />
        ) : activeImage ? (
          <Image
            src={activeImage.src}
            alt={activeImage.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-contain bg-[var(--bg-deep)]"
          />
        ) : null}
      </div>

      {activeImage?.caption && (
        <p className="border-t border-[var(--border-hairline)] px-5 py-3 text-[13px] text-[var(--text-muted)]">
          {activeImage.caption}
        </p>
      )}

      {images.length > 1 && (
        <div className="flex flex-wrap gap-2 border-t border-[var(--border-hairline)] bg-[var(--bg-deep)] p-3">
          {images.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`rounded-[8px] px-3 py-1.5 font-mono text-[12px] tabular-nums transition-colors duration-150 ${
                idx === activeIndex
                  ? "bg-[var(--text-primary)] text-[var(--bg-page)]"
                  : "border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {`Screen 0${idx + 1}`}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
