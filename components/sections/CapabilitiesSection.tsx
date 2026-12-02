"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";

const EASE = [0.22, 1, 0.36, 1] as const;

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="border-b border-[var(--border-hairline)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[12px] text-[var(--text-muted)]">
            02 · Capabilities &amp; stack
          </p>
          <h2
            id="capabilities-heading"
            className="mt-2 text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[34px]"
          >
            Engineering across interfaces, data, and spatial craft
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PROFILE.capabilities.map((group, idx) => (
            <motion.div
              key={group.index}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.32, delay: idx * 0.05, ease: EASE }}
              className="flex flex-col justify-between rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
                  <h3 className="text-[17px] font-medium text-[var(--text-primary)]">
                    {group.title}
                  </h3>
                  <span className="font-mono text-[12px] tabular-nums text-[var(--accent)]">
                    {group.index}
                  </span>
                </div>

                <p className="mt-4 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                  {group.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[var(--border-hairline)] pt-4">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-[14px] text-[var(--text-primary)]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 shrink-0 rounded-full bg-[var(--text-muted)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
