"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Award, Maximize2, ShieldCheck } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SITE_COPY } from "@/data/projects";
import { audioEngine } from "@/lib/audio";
import { ScrambleText } from "@/components/hud/ScrambleText";
import type { AchievementCategory, AchievementItem } from "@/types/portfolio";

interface CredentialsChapterProps {
  onSelectCertificate: (achievement: AchievementItem) => void;
}

type CategoryFilter = "All" | AchievementCategory;

const FILTER_TABS: readonly { id: CategoryFilter; label: string }[] = [
  { id: "All", label: "All (9)" },
  { id: "Competitions & Assessments", label: "Competitions & SQL (3)" },
  { id: "Google for Education", label: "Google for Education (3)" },
  { id: "IBM SkillsBuild", label: "IBM SkillsBuild (3)" },
] as const;

export function CredentialsChapter({
  onSelectCertificate,
}: CredentialsChapterProps) {
  const [filter, setFilter] = useState<CategoryFilter>("All");

  const visibleAchievements =
    filter === "All"
      ? PROFILE.achievements
      : PROFILE.achievements.filter((item) => item.category === filter);

  const featuredHonors = visibleAchievements.filter((item) => item.featured);
  const digitalBadges = visibleAchievements.filter((item) => !item.featured);

  return (
    <section
      id="credentials"
      aria-label="Credentials, Honors and Universitas Ciputra Leadership"
      className="pointer-events-none relative scroll-mt-16 px-4 py-20 sm:px-8 lg:px-10"
    >
      <div className="pointer-events-auto mx-auto max-w-7xl space-y-10">
        {/* Header & Interactive Filter Strip */}
        <div className="flex flex-col justify-between gap-5 border border-[var(--hairline)] bg-[var(--bg-surface)] p-6 backdrop-blur-md lg:flex-row lg:items-end lg:p-7">
          <div>
            <h2 className="text-[clamp(1.85rem,3.3vw,2.65rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--ink-primary)]">
              <ScrambleText text={SITE_COPY.credentialsHeading} as="span" />
            </h2>
            <p className="mt-2 max-w-2xl text-[15px] leading-[1.6] text-[var(--ink-secondary)]">
              {SITE_COPY.credentialsSubhead}
            </p>
          </div>

          <div className="flex flex-col items-start gap-2.5 lg:items-end">
            <span className="font-mono text-[11px] tabular-nums text-[var(--ink-telemetry)]">
              04/06 · {PROFILE.achievements.length} Verified Certificates ·{" "}
              {PROFILE.committees.length} UC Committees
            </span>
            <div
              className="flex flex-wrap gap-1.5"
              role="tablist"
              aria-label="Filter credentials by issuer"
            >
              {FILTER_TABS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      audioEngine.playClickConfirm();
                      setFilter(tab.id);
                    }}
                    onMouseEnter={() => audioEngine.playHoverTick()}
                    className={`border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                      active
                        ? "border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-canvas)]"
                        : "border-[var(--hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Spotlight Honors & Assessments (RAISE 2023, HackerRank SQL, ISB Summer School 2.0) */}
        {featuredHonors.length > 0 && (
          <div className="grid gap-5 md:grid-cols-3">
            {featuredHonors.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col justify-between border border-[var(--hairline)] bg-[var(--bg-surface)] backdrop-blur-md transition-colors hover:border-[var(--hairline-strong)]"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playClickConfirm();
                      onSelectCertificate(item);
                    }}
                    onMouseEnter={() => audioEngine.playHoverTick()}
                    aria-label={`Inspect ${item.title} certificate`}
                    className="relative block aspect-[16/11] w-full overflow-hidden border-b border-[var(--hairline)] bg-[var(--bg-elevated)]"
                  >
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fill
                      unoptimized
                      loading="eager"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 [transition-timing-function:var(--ease-expo)] group-hover:scale-[1.02]"
                    />
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 border border-[var(--hairline-strong)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[10px] text-[var(--ink-primary)] backdrop-blur-md">
                      <Maximize2 size={11} strokeWidth={1.5} />
                      <span>Zoom</span>
                    </span>
                  </button>

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-[var(--signal-accent)]">
                      <span>{item.issuer}</span>
                      <span className="tabular-nums text-[var(--ink-telemetry)]">
                        {item.issuedDate}
                      </span>
                    </div>
                    <h3 className="mt-2 text-[17px] font-semibold leading-[1.25] tracking-[-0.015em] text-[var(--ink-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.58] text-[var(--ink-secondary)]">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--hairline)] px-5 py-3 font-mono text-[10px] text-[var(--ink-telemetry)]">
                  <span>
                    {item.credentialId ? `ID ${item.credentialId}` : item.credentialBadge}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playClickConfirm();
                      onSelectCertificate(item);
                    }}
                    className="text-[var(--ink-primary)] hover:text-[var(--signal-accent)]"
                  >
                    Inspect Document →
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Digital Certifications Shelf (Google for Education & IBM SkillsBuild SVG Badges) */}
        {digitalBadges.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {digitalBadges.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col justify-between border border-[var(--hairline)] bg-[var(--bg-surface)] backdrop-blur-md transition-colors hover:border-[var(--hairline-strong)]"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playClickConfirm();
                      onSelectCertificate(item);
                    }}
                    onMouseEnter={() => audioEngine.playHoverTick()}
                    aria-label={`Inspect ${item.title} certificate`}
                    className="relative block aspect-[1200/850] w-full overflow-hidden border-b border-[var(--hairline)] bg-white"
                  >
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fill
                      unoptimized
                      loading="eager"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-contain transition-transform duration-500 [transition-timing-function:var(--ease-expo)] group-hover:scale-[1.02]"
                    />
                    <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 border border-[var(--hairline-strong)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink-primary)] backdrop-blur-md">
                      <Maximize2 size={10} strokeWidth={1.5} />
                      <span>Preview</span>
                    </span>
                  </button>

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                      <span className="inline-flex items-center gap-1 text-[var(--signal-accent)]">
                        <ShieldCheck size={12} strokeWidth={1.5} />
                        <span>{item.issuer}</span>
                      </span>
                      <span className="tabular-nums text-[var(--ink-telemetry)]">
                        {item.issuedDate}
                      </span>
                    </div>
                    <h3 className="mt-2 text-[16px] font-semibold leading-[1.25] tracking-[-0.015em] text-[var(--ink-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-[var(--ink-secondary)]">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-[var(--hairline)] px-5 py-3 font-mono text-[10px]">
                  <span className="text-[var(--ink-telemetry)]">
                    {item.validThrough
                      ? `Valid until ${item.validThrough}`
                      : item.credentialBadge ?? "Verified"}
                  </span>

                  {item.verifyUrl ? (
                    <a
                      href={item.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => audioEngine.playClickConfirm()}
                      className="inline-flex items-center gap-1 text-[var(--signal-accent)] hover:underline"
                    >
                      <span>Verify Credly</span>
                      <ArrowUpRight size={11} strokeWidth={1.5} />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        audioEngine.playClickConfirm();
                        onSelectCertificate(item);
                      }}
                      className="text-[var(--ink-primary)] hover:text-[var(--signal-accent)]"
                    >
                      Open Certificate →
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Universitas Ciputra Campus Leadership & Operations */}
        <div className="border border-[var(--hairline)] bg-[var(--bg-surface)] p-6 backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline)] pb-4">
            <h3 className="inline-flex items-center gap-2 text-[20px] font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">
              <Award size={18} strokeWidth={1.5} className="text-[var(--signal-accent)]" />
              <span>Universitas Ciputra Leadership &amp; Committees</span>
            </h3>
            <span className="font-mono text-[11px] text-[var(--ink-telemetry)]">
              Surabaya · 3 Operational Committees
            </span>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {PROFILE.committees.map((committee) => (
              <div
                key={committee.id}
                className="flex flex-col justify-between border border-[var(--hairline)] bg-[var(--bg-elevated)] p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="font-medium text-[var(--signal-accent)]">
                      {committee.shortCode} · {committee.role}
                    </span>
                    <span className="tabular-nums text-[var(--ink-telemetry)]">
                      {committee.period}
                    </span>
                  </div>
                  <h4 className="mt-2 text-[16px] font-semibold leading-[1.25] text-[var(--ink-primary)]">
                    {committee.organization}
                  </h4>
                  <p className="mt-2 text-[13px] leading-[1.58] text-[var(--ink-secondary)]">
                    {committee.summary}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--hairline)] pt-3">
                  {committee.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="border border-[var(--hairline)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink-telemetry)]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
