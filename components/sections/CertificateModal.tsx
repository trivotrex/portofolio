"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X } from "lucide-react";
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
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] shadow-[var(--shadow-floating)]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-deep)] px-5 py-3.5">
              <div>
                <h3
                  id="certificate-modal-title"
                  className="text-[16px] font-medium text-[var(--text-primary)]"
                >
                  {achievement.title}
                </h3>
                <p className="font-mono text-[12px] text-[var(--text-muted)]">
                  {achievement.issuer} · {achievement.year}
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

            <div className="relative aspect-[16/10] w-full bg-[var(--bg-deep)]">
              <Image
                src={achievement.imageSrc}
                alt={achievement.imageAlt}
                fill
                sizes="(max-width: 768px) 95vw, 672px"
                className="object-contain p-3"
              />
            </div>

            <p className="border-t border-[var(--border-hairline)] px-5 py-4 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
              {achievement.summary}
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
