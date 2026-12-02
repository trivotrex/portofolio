"use client";

import { useEffect } from "react";
import Image from "next/image";
import { ExternalLink, ShieldCheck, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { AchievementItem } from "@/types/portfolio";

interface CertificateModalProps {
  achievement: AchievementItem | null;
  onClose: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function CertificateModal({
  achievement,
  onClose,
}: CertificateModalProps) {
  useEffect(() => {
    if (!achievement) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [achievement, onClose]);

  return (
    <AnimatePresence>
      {achievement && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: EASE }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] shadow-[var(--shadow-floating)]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-deep)] px-5 py-4">
              <div>
                <h3
                  id="certificate-modal-title"
                  className="text-[16px] font-medium text-[var(--text-primary)]"
                >
                  {achievement.title}
                </h3>
                <p className="mt-0.5 font-mono text-[12px] text-[var(--text-muted)]">
                  {achievement.issuer} · Issued {achievement.issuedDate}
                  {achievement.validThrough
                    ? ` · Valid through ${achievement.validThrough}`
                    : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[var(--bg-deep)] p-4">
              <Image
                src={achievement.imageSrc}
                alt={achievement.imageAlt}
                fill
                sizes="(max-width: 768px) 95vw, 672px"
                className="rounded-[8px] object-contain p-4"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-[var(--border-hairline)] px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                {achievement.summary}
              </p>

              {achievement.verifyUrl ? (
                <a
                  href={achievement.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 shrink-0 items-center gap-2 rounded-[8px] bg-[var(--text-primary)] px-4 text-[13px] font-medium text-[var(--bg-page)] transition-colors duration-150 hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                >
                  <ShieldCheck size={16} strokeWidth={1.5} />
                  <span>Verify on Credly</span>
                  <ExternalLink size={14} strokeWidth={1.5} />
                </a>
              ) : null}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
