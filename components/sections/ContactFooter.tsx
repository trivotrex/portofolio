"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, FileText, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 lg:col-span-7">
              <p className="font-mono text-[12px] text-[var(--text-muted)]">
                04 · Contact
              </p>
              <h2 className="mt-2 text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[34px]">
                Let&apos;s build something thoughtful
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-[1.6] text-[var(--text-secondary)]">
                Open to software engineering internships, data science collaborations, and product builds. Reach out directly by email or explore my repositories and resume.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-11 items-center gap-2 rounded-[8px] bg-[var(--text-primary)] px-4 text-[14px] font-medium text-[var(--bg-page)] transition-colors duration-150 hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                >
                  {copied ? (
                    <>
                      <Check size={16} strokeWidth={1.5} />
                      <span>Copied {PROFILE.email}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={16} strokeWidth={1.5} />
                      <span>Copy {PROFILE.email}</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex h-11 items-center gap-2 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-raised)] px-4 text-[14px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)]"
                >
                  <Mail size={16} strokeWidth={1.5} />
                  <span>Open mail app</span>
                </a>
              </div>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-5">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-between rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-deep)] px-4 py-3 text-[14px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--accent)]"
              >
                <span>GitHub</span>
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </a>

              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-between rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-deep)] px-4 py-3 text-[14px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--accent)]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </a>

              <a
                href={PROFILE.links.piano}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-between rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-deep)] px-4 py-3 text-[14px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--accent)]"
              >
                <span>Piano (trivmuse)</span>
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </a>

              <Link
                href="/resume"
                className="flex min-h-[48px] items-center justify-between rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-deep)] px-4 py-3 text-[14px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--accent)]"
              >
                <span>Resume / CV</span>
                <FileText size={16} strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>

        {/* Minimal footer bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-hairline)] pt-6 font-mono text-[12px] text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>
            © 2026 {PROFILE.name} · {PROFILE.handle}
          </p>
          <p>Built with Next.js, TypeScript &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
