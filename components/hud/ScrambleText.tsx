"use client";

import { useCallback, useEffect, useRef } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-#";

interface ScrambleTextProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  triggerOnView?: boolean;
  triggerOnHover?: boolean;
  durationMs?: number;
}

export function ScrambleText({
  text,
  as = "span",
  className = "",
  triggerOnView = true,
  triggerOnHover = true,
  durationMs = 480,
}: ScrambleTextProps) {
  const elRef = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const hasPlayedViewRef = useRef(false);

  const runDecode = useCallback(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (elRef.current) elRef.current.textContent = text;
      return;
    }

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
    }

    const start = performance.now();
    const length = text.length;

    const frame = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / durationMs);
      const lockedCount = Math.floor(ratio * length);

      let out = "";
      for (let i = 0; i < length; i++) {
        const ch = text[i];
        if (ch === " " || i < lockedCount) {
          out += ch;
        } else {
          out += GLYPHS[(i + Math.floor(elapsed / 28)) % GLYPHS.length];
        }
      }

      if (elRef.current) {
        elRef.current.textContent = out;
      }

      if (ratio < 1) {
        rafRef.current = window.requestAnimationFrame(frame);
      } else {
        if (elRef.current) elRef.current.textContent = text;
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(frame);
  }, [durationMs, text]);

  useEffect(() => {
    const node = elRef.current;
    if (!node) return;
    node.textContent = text;

    if (!triggerOnView) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasPlayedViewRef.current) {
            hasPlayedViewRef.current = true;
            runDecode();
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [runDecode, text, triggerOnView]);

  const handleMouseEnter = () => {
    if (triggerOnHover) {
      runDecode();
    }
  };

  const Tag = as;

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        elRef.current = node;
      }}
      onMouseEnter={handleMouseEnter}
      className={className}
    >
      {text}
    </Tag>
  );
}
