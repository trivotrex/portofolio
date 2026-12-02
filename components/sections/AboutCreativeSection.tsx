"use client";

import { useState } from "react";
import Image from "next/image";
import { Award, Maximize2 } from "lucide-react";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import type { AchievementItem } from "@/types/portfolio";
import { PianoHarmonicStudio } from "@/components/sections/PianoHarmonicStudio";
import { CertificateModal } from "@/components/sections/CertificateModal";

const EASE = [0.22, 1, 0.36, 1] as const;

export function AboutCreativeSection() {
  const [selectedCert, setSelectedCert] = useState<AchievementItem | null>(null);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[var(--border-hairline)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrative & Education */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.34, ease: EASE }}
            className="min-w-0 lg:col-span-6"
          >
            <p className="font-mono text-[12px] text-[var(--text-muted)]">
              03 · About &amp; creative craft
            </p>
            <h2
              id="about-heading"
              className="mt-2 text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[34px]"
            >
              Analytical systems, human tempo
            </h2>

            <div className="mt-5 space-y-4 text-[15px] leading-[1.7] text-[var(--text-secondary)]">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Diamond Scholarship highlight card */}
            <div className="mt-6 rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-[12px] text-[var(--accent)]">
                    <Award size={15} strokeWidth={1.5} />
                    <span>{PROFILE.education.scholarship}</span>
                  </div>
                  <h3 className="mt-1.5 text-[16px] font-medium text-[var(--text-primary)]">
                    {PROFILE.education.institution} — {PROFILE.education.program}
                  </h3>
                </div>
              </div>
              <p className="mt-2 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                {PROFILE.education.detail}
              </p>
            </div>
          </motion.div>

          {/* Interactive Piano Studio */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.34, delay: 0.06, ease: EASE }}
            className="min-w-0 lg:col-span-6"
          >
            <PianoHarmonicStudio />
          </motion.div>
        </div>

        {/* Credentials & Competitions */}
        <div className="mt-14 border-t border-[var(--border-hairline)] pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-[18px] font-medium text-[var(--text-primary)]">
              Credentials &amp; competitions
            </h3>
            <span className="font-mono text-[12px] tabular-nums text-[var(--text-muted)]">
              {PROFILE.achievements.length} verified records
            </span>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PROFILE.achievements.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedCert(item)}
                className="group flex flex-col overflow-hidden rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-card)] text-left transition-colors duration-150 hover:border-[var(--border-strong)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-deep)]">
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <span className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-page)]/85 text-[var(--text-secondary)] transition-colors duration-150 group-hover:text-[var(--text-primary)]">
                    <Maximize2 size={14} strokeWidth={1.5} />
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                      <span>{item.issuer}</span>
                      <span>{item.year}</span>
                    </div>
                    <h4 className="mt-1.5 text-[15px] font-medium text-[var(--text-primary)]">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-[var(--text-secondary)]">
                      {item.summary}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <CertificateModal
        achievement={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}
