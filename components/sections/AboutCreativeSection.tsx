"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import { PianoHarmonicStudio } from "@/components/sections/PianoHarmonicStudio";
import DecryptedText from "@/components/reactbits/DecryptedText";

const EASE = [0.22, 1, 0.36, 1] as const;

export function AboutCreativeSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[var(--border-hairline)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrative & Creative Practice */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.34, ease: EASE }}
            className="min-w-0 lg:col-span-6"
          >
            <p className="font-mono text-[12px] text-[var(--text-muted)]">
              <DecryptedText
                text="05 · About & acoustic craft"
                animateOn="view"
                sequential
                speed={14}
                maxIterations={3}
                characters="0123456789ABCDEF·/"
              />
            </p>
            <h2
              id="about-heading"
              className="mt-2 text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[36px]"
            >
              Analytical systems, human tempo
            </h2>

            <div className="mt-6 space-y-4 text-[15px] leading-[1.7] text-[var(--text-secondary)]">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-6">
              <a
                href={PROFILE.links.piano}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-raised)] px-4 text-[13px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>Explore trivmuse</span>
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </a>

              <a
                href="#leadership"
                className="inline-flex h-10 items-center px-3 text-[13px] text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
              >
                UC committee roles ↑
              </a>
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
      </div>
    </section>
  );
}
