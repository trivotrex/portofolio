"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowUpRight, ShieldCheck, X } from "lucide-react";
import { audioEngine } from "@/lib/audio";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import type { AchievementItem } from "@/types/portfolio";

interface CertificateLightboxProps {
  achievement: AchievementItem | null;
  onClose: () => void;
}

export function CertificateLightbox({
  achievement,
  onClose,
}: CertificateLightboxProps) {
  const { stop, start } = useSmoothScroll();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!achievement) return;

    stop();
    document.body.style.overflow = "hidden";

    const panel = panelRef.current;
    if (panel && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(
        panel,
        { scale: 0.97, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.32,
          ease: "expo.out",
          clearProps: "transform",
        }
      );
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        audioEngine.playClickConfirm();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      if (panel) gsap.killTweensOf(panel);
      document.body.style.overflow = "";
      start();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [achievement, onClose, start, stop]);

  if (!achievement) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
    >
      <div
        onClick={() => {
          audioEngine.playClickConfirm();
          onClose();
        }}
        className="fixed inset-0 bg-black/55 backdrop-blur-sm"
      />

      <div
        ref={panelRef}
        data-lenis-prevent
        className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden border border-[var(--hairline-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] backdrop-blur-xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[var(--hairline)] bg-[var(--bg-elevated)] px-5 py-3.5">
          <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--ink-telemetry)]">
            <ShieldCheck size={15} strokeWidth={1.5} className="text-[var(--signal-accent)]" />
            <span>
              {achievement.issuer} · {achievement.issuedDate}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              audioEngine.playClickConfirm();
              onClose();
            }}
            aria-label="Close certificate preview"
            className="inline-flex h-8 w-8 items-center justify-center border border-[var(--hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
          >
            <X size={16} strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          <div className="relative h-[54vh] min-h-[280px] w-full border border-[var(--hairline)] bg-white">
            <Image
              src={achievement.imageSrc}
              alt={achievement.imageAlt}
              fill
              unoptimized
              sizes="(max-width: 1024px) 92vw, 860px"
              className="object-contain p-2 sm:p-4"
            />
          </div>

          <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2
                id="certificate-lightbox-title"
                className="text-[22px] font-semibold tracking-[-0.02em] text-[var(--ink-primary)]"
              >
                {achievement.title}
              </h2>
              <p className="mt-1.5 max-w-2xl text-[14px] leading-[1.6] text-[var(--ink-secondary)]">
                {achievement.summary}
              </p>
              <div className="mt-3 flex flex-wrap gap-2 font-mono text-[11px] text-[var(--ink-telemetry)]">
                {achievement.validThrough && (
                  <span className="border border-[var(--hairline)] bg-[var(--bg-elevated)] px-2.5 py-0.5">
                    Valid through {achievement.validThrough}
                  </span>
                )}
                {achievement.credentialId && (
                  <span className="border border-[var(--hairline)] bg-[var(--bg-elevated)] px-2.5 py-0.5">
                    ID: {achievement.credentialId}
                  </span>
                )}
              </div>
            </div>

            {achievement.verifyUrl && (
              <a
                href={achievement.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => audioEngine.playClickConfirm()}
                className="inline-flex h-10 shrink-0 items-center gap-1.5 bg-[var(--ink-primary)] px-4 font-mono text-[11px] text-[var(--bg-canvas)] hover:opacity-88"
              >
                <span>Verify on Credly</span>
                <ArrowUpRight size={14} strokeWidth={1.5} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
