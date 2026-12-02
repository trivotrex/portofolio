"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ExternalLink, Maximize2, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import type { AchievementCategory, AchievementItem } from "@/types/portfolio";
import { CertificateModal } from "@/components/sections/CertificateModal";
import { useTheme } from "@/components/providers/ThemeProvider";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import TiltedCard from "@/components/reactbits/TiltedCard";
import DecryptedText from "@/components/reactbits/DecryptedText";

const CATEGORIES: readonly ("All" | AchievementCategory)[] = [
  "All",
  "Google for Education",
  "IBM SkillsBuild",
  "Competitions & Assessments",
] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

export function CredentialsSection() {
  const { theme } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | AchievementCategory
  >("All");
  const [selectedCert, setSelectedCert] = useState<AchievementItem | null>(
    null
  );

  const filtered =
    selectedCategory === "All"
      ? PROFILE.achievements
      : PROFILE.achievements.filter((item) => item.category === selectedCategory);

  const countFor = (category: "All" | AchievementCategory) =>
    category === "All"
      ? PROFILE.achievements.length
      : PROFILE.achievements.filter((item) => item.category === category)
          .length;

  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="border-b border-[var(--border-hairline)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[12px] text-[var(--text-muted)]">
                <DecryptedText
                  text="04 · Verified credentials & achievements"
                  animateOn="view"
                  sequential
                  speed={14}
                  maxIterations={3}
                  characters="0123456789ABCDEF·/"
                />
              </p>
              <h2
                id="credentials-heading"
                className="mt-2 text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[36px]"
              >
                Certifications, badges &amp; competitions
              </h2>
            </div>

            <span className="font-mono text-[12px] tabular-nums text-[var(--text-muted)]">
              {PROFILE.achievements.length} verified records
            </span>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter credentials by issuer"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex h-9 items-center gap-2 rounded-[8px] border px-3 text-[13px] font-medium transition-colors duration-150 ${
                    active
                      ? "border-[var(--accent)] bg-[var(--bg-raised)] text-[var(--text-primary)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>{category}</span>
                  <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                    {countFor(category)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Credentials Grid: Natural card height + 3D Tilted Certificate Plate */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => {
            const isVectorCert = item.imageSrc.endsWith(".svg");
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.3,
                  delay: (idx % 3) * 0.04,
                  ease: EASE,
                }}
                className="flex"
              >
                <SpotlightCard
                  spotlightColor={
                    theme === "dark"
                      ? "rgba(212, 155, 84, 0.13)"
                      : "rgba(154, 99, 31, 0.09)"
                  }
                  intensity={0.7}
                  spotlightSize={320}
                  borderGlow={0.32}
                  theme={theme}
                  className="flex h-full w-full flex-col overflow-hidden !rounded-[16px] !border !border-[var(--border-hairline)] !bg-[var(--bg-card)] !p-4 transition-colors duration-150 hover:!border-[var(--border-strong)]"
                >
                  {/* 3D Tilted Certificate Plate */}
                  <div className="relative aspect-[16/11] w-full">
                    <TiltedCard
                      rotateAmplitude={8}
                      scaleOnHover={1.02}
                      glare={theme === "dark" ? 0.16 : 0.22}
                      glareColor={theme === "dark" ? "#f3d9b1" : "#ffffff"}
                      shadow={theme === "dark" ? 0.35 : 0.14}
                      radius={10}
                      containerWidth="100%"
                      containerHeight="100%"
                      imageWidth="100%"
                      imageHeight="100%"
                      className="h-full w-full"
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedCert(item)}
                        aria-label={`Inspect ${item.title} certificate`}
                        className="group relative h-full w-full overflow-hidden rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-deep)] text-left"
                      >
                        <Image
                          src={item.imageSrc}
                          alt={item.imageAlt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className={
                            isVectorCert
                              ? "object-contain p-1.5"
                              : "object-cover object-center"
                          }
                        />
                        <span className="absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-page)]/90 text-[var(--text-secondary)] transition-colors duration-150 group-hover:border-[var(--accent)] group-hover:text-[var(--text-primary)]">
                          <Maximize2 size={14} strokeWidth={1.5} />
                        </span>
                      </button>
                    </TiltedCard>
                  </div>

                  {/* Metadata & Summary */}
                  <div className="flex flex-1 flex-col justify-between pt-4">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                        <span className="text-[var(--accent)]">
                          {item.issuer}
                        </span>
                        <span className="tabular-nums">{item.issuedDate}</span>
                      </div>

                      <h3 className="mt-2 text-[16px] font-medium leading-[1.3] text-[var(--text-primary)]">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-[13px] leading-[1.6] text-[var(--text-secondary)]">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3">
                      <button
                        type="button"
                        onClick={() => setSelectedCert(item)}
                        className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
                      >
                        <ShieldCheck
                          size={14}
                          strokeWidth={1.5}
                          className="text-[var(--positive)]"
                        />
                        <span>
                          {item.validThrough
                            ? `Valid through ${item.validThrough}`
                            : item.credentialBadge ?? "Inspect record"}
                        </span>
                      </button>

                      {item.verifyUrl ? (
                        <a
                          href={item.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[12px] text-[var(--accent)] transition-colors duration-150 hover:underline"
                        >
                          <span>Credly</span>
                          <ExternalLink size={12} strokeWidth={1.5} />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedCert(item)}
                          className="inline-flex items-center gap-1 font-mono text-[12px] text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--text-primary)]"
                        >
                          <span>View</span>
                          <ArrowUpRight size={12} strokeWidth={1.5} />
                        </button>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      <CertificateModal
        achievement={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}
