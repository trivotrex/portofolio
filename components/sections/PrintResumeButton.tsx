"use client";

import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex h-10 items-center gap-2 bg-[var(--ink-primary)] px-4 font-mono text-[11px] tracking-[0.08em] text-[var(--bg-canvas)] transition-opacity hover:opacity-88"
    >
      <Printer size={14} strokeWidth={1.5} />
      <span>PRINT / SAVE PDF</span>
    </button>
  );
}
