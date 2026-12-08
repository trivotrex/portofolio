"use client";

import { useEffect, useRef, useState } from "react";
import { CHAPTERS } from "@/data/projects";
import { scrollTelemetry, subscribeChapter } from "@/lib/scroll";

export function ScrollProgressReadout() {
  const valueRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let rafId = 0;
    let lastStr = "";

    const update = () => {
      const pct = (scrollTelemetry.progress * 100).toFixed(1).padStart(4, "0");
      const nextStr = `${pct}%`;
      if (valueRef.current && nextStr !== lastStr) {
        valueRef.current.textContent = nextStr;
        lastStr = nextStr;
      }
      rafId = window.requestAnimationFrame(update);
    };

    rafId = window.requestAnimationFrame(update);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <span
      ref={valueRef}
      className="tabular-nums font-mono text-[11px] tracking-[0.08em] text-[var(--ink-primary)]"
    >
      00.0%
    </span>
  );
}

export function ChapterIndexReadout() {
  const [chapterIdx, setChapterIdx] = useState(0);

  useEffect(() => {
    setChapterIdx(scrollTelemetry.chapterIndex);
    return subscribeChapter((idx) => setChapterIdx(idx));
  }, []);

  const current = CHAPTERS[chapterIdx] ?? CHAPTERS[0];

  return (
    <span className="tabular-nums font-mono text-[11px] tracking-[0.08em] text-[var(--ink-telemetry)]">
      {current.indexLabel} <span className="hidden sm:inline">{`// ${current.code}`}</span>
    </span>
  );
}

export function CursorCoordsReadout() {
  const coordsRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let rafId = 0;
    let lastCoords = "";

    const update = () => {
      const x = String(scrollTelemetry.mousePxX).padStart(4, "0");
      const y = String(scrollTelemetry.mousePxY).padStart(4, "0");
      const next = `X:${x} // Y:${y}`;
      if (coordsRef.current && next !== lastCoords) {
        coordsRef.current.textContent = next;
        lastCoords = next;
      }
      rafId = window.requestAnimationFrame(update);
    };

    rafId = window.requestAnimationFrame(update);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <span
      ref={coordsRef}
      className="tabular-nums font-mono text-[10px] tracking-[0.1em] text-[var(--ink-telemetry)]"
    >
      X:0000 // Y:0000
    </span>
  );
}
