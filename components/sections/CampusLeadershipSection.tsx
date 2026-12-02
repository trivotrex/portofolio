"use client";

import { Award, Cpu, Handshake, PackageCheck } from "lucide-react";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import { useTheme } from "@/components/providers/ThemeProvider";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import DecryptedText from "@/components/reactbits/DecryptedText";

const EASE = [0.22, 1, 0.36, 1] as const;

function committeeIcon(shortCode: string) {
  switch (shortCode) {
    case "UCDC":
      return <PackageCheck size={16} strokeWidth={1.5} />;
    case "FYP":
      return <Handshake size={16} strokeWidth={1.5} />;
    case "UCIC":
    default:
      return <Cpu size={16} strokeWidth={1.5} />;
  }
}

export function CampusLeadershipSection() {
  const { theme } = useTheme();

  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading"
      className="border-b border-[var(--border-hairline)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[12px] text-[var(--text-muted)]">
              <DecryptedText
                text="03 · Universitas Ciputra leadership"
                animateOn="view"
                sequential
                speed={14}
                maxIterations={3}
                characters="0123456789ABCDEF·/"
              />
            </p>
            <h2
              id="leadership-heading"
              className="mt-2 text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[36px]"
            >
              Campus committees &amp; scholarship at UC
            </h2>
          </div>

          <p className="font-mono text-[12px] tabular-nums text-[var(--text-muted)]">
            {PROFILE.committees.length} active committees
          </p>
        </div>

        {/* Diamond Scholarship Anchor Panel */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.32, ease: EASE }}
          className="mt-10"
        >
          <SpotlightCard
            spotlightColor={
              theme === "dark"
                ? "rgba(212, 155, 84, 0.12)"
                : "rgba(154, 99, 31, 0.08)"
            }
            intensity={0.65}
            spotlightSize={420}
            borderGlow={0.3}
            theme={theme}
            className="!rounded-[16px] !border !border-[var(--border-hairline)] !bg-[var(--bg-card)] !p-6"
          >
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-2 font-mono text-[12px] text-[var(--accent)]">
                  <Award size={16} strokeWidth={1.5} />
                  <span>{PROFILE.education.scholarship}</span>
                </div>
                <h3 className="mt-2 text-[20px] font-medium text-[var(--text-primary)]">
                  {PROFILE.education.institution} — {PROFILE.education.program}
                </h3>
                <p className="mt-2 max-w-3xl text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                  {PROFILE.education.detail}
                </p>
              </div>

              <div className="shrink-0 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-deep)] px-4 py-3 font-mono text-[12px] text-[var(--text-secondary)]">
                School of Information Technology
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* 3 UC Committees Grid */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {PROFILE.committees.map((committee, idx) => (
            <motion.div
              key={committee.id}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.32, delay: idx * 0.05, ease: EASE }}
              className="flex"
            >
              <SpotlightCard
                spotlightColor={
                  theme === "dark"
                    ? "rgba(212, 155, 84, 0.14)"
                    : "rgba(154, 99, 31, 0.10)"
                }
                intensity={0.72}
                spotlightSize={320}
                borderGlow={0.35}
                theme={theme}
                className="flex w-full flex-col justify-between !rounded-[16px] !border !border-[var(--border-hairline)] !bg-[var(--bg-card)] !p-6 transition-colors duration-150 hover:!border-[var(--border-strong)]"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
                    <span className="inline-flex items-center gap-2 font-mono text-[12px] text-[var(--accent)]">
                      {committeeIcon(committee.shortCode)}
                      <span>{committee.shortCode}</span>
                    </span>
                    <span className="font-mono text-[12px] tabular-nums text-[var(--text-muted)]">
                      {committee.period}
                    </span>
                  </div>

                  <p className="mt-4 font-mono text-[12px] text-[var(--text-muted)]">
                    {committee.institution}
                  </p>
                  <h3 className="mt-1 text-[18px] font-medium leading-[1.3] text-[var(--text-primary)]">
                    {committee.role}
                  </h3>
                  <p className="mt-1 text-[14px] font-medium text-[var(--text-secondary)]">
                    {committee.fullName}
                  </p>

                  <p className="mt-3 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                    {committee.summary}
                  </p>
                </div>

                <ul
                  aria-label={`${committee.shortCode} focus areas`}
                  className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border-hairline)] pt-4"
                >
                  {committee.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-raised)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
