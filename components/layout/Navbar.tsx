"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { AcousticMonogram } from "@/components/brand/AcousticMonogram";
import DecryptedText from "@/components/reactbits/DecryptedText";
import { PROFILE } from "@/data/profile";

const NAV_LINKS = [
  { label: "Story", href: "/#story" },
  { label: "Work", href: "/#work" },
  { label: "Leadership", href: "/#leadership" },
  { label: "Credentials", href: "/#credentials" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { scrollTo } = useSmoothScroll();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleAnchorClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (pathname === "/" && href.startsWith("/#")) {
      event.preventDefault();
      setMobileOpen(false);
      scrollTo(href.slice(1));
    } else {
      setMobileOpen(false);
    }
  };

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-page)]/90 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-3 text-[16px] font-medium tracking-[-0.01em] text-[var(--text-primary)] transition-colors duration-150 hover:text-[var(--accent)]"
        >
          <AcousticMonogram className="h-7 w-7 shrink-0" />
          <DecryptedText
            text={PROFILE.handle}
            animateOn="hover"
            speed={35}
            maxIterations={8}
            sequential
            className="text-[var(--text-primary)]"
            encryptedClassName="text-[var(--accent)]"
          />
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={(event) => handleAnchorClick(event, item.href)}
              className="rounded-[8px] px-3 py-2 text-[14px] font-normal text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)]"
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/resume"
            className={`rounded-[8px] px-3 py-2 text-[14px] font-normal transition-colors duration-150 hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)] ${
              pathname === "/resume"
                ? "bg-[var(--bg-raised)] text-[var(--text-primary)]"
                : "text-[var(--text-secondary)]"
            }`}
          >
            Resume
          </Link>

          <div
            aria-hidden="true"
            className="mx-2 h-4 w-px bg-[var(--border-hairline)]"
          />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {theme === "dark" ? (
              <Sun size={16} strokeWidth={1.5} />
            ) : (
              <Moon size={16} strokeWidth={1.5} />
            )}
          </button>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {theme === "dark" ? (
              <Sun size={18} strokeWidth={1.5} />
            ) : (
              <Moon size={18} strokeWidth={1.5} />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-strong)]"
          >
            {mobileOpen ? (
              <X size={18} strokeWidth={1.5} />
            ) : (
              <Menu size={18} strokeWidth={1.5} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="border-t border-[var(--border-hairline)] bg-[var(--bg-page)] px-6 py-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(event) => handleAnchorClick(event, item.href)}
                  className="flex min-h-[44px] items-center justify-between rounded-[8px] px-3 text-[15px] text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-raised)]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[12px] text-[var(--text-muted)]">
                    /
                  </span>
                </Link>
              ))}
              <Link
                href="/resume"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-between rounded-[8px] px-3 text-[15px] text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-raised)]"
              >
                <span>Resume</span>
                <span className="font-mono text-[12px] text-[var(--accent)]">
                  CV
                </span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
