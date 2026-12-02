"use client";

import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex h-10 items-center gap-2 rounded-[8px] bg-[var(--text-primary)] px-4 text-[13px] font-medium text-[var(--bg-page)] transition-colors duration-150 hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
    >
      <Printer size={15} strokeWidth={1.5} />
      <span>Print / Save PDF</span>
    </button>
  );
}
