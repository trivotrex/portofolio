"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { scrollTelemetry } from "@/lib/scroll";
import { audioEngine } from "@/lib/audio";
import type { ThemePolarity } from "@/types/portfolio";

interface ThemeContextValue {
  theme: ThemePolarity;
  toggleTheme: () => void;
  setTheme: (theme: ThemePolarity) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_KEY = "niel-spatial-theme";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemePolarity>("light");

  useEffect(() => {
    const initial: ThemePolarity =
      document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    setThemeState(initial);
    const mix = initial === "dark" ? 1 : 0;
    scrollTelemetry.themeMix = mix;
    scrollTelemetry.targetThemeMix = mix;
  }, []);

  const setTheme = useCallback((next: ThemePolarity) => {
    setThemeState(next);
    document.documentElement.dataset.theme = next;
    scrollTelemetry.targetThemeMix = next === "dark" ? 1 : 0;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, []);

  const toggleTheme = useCallback(() => {
    audioEngine.playClickConfirm();
    setTheme(theme === "dark" ? "light" : "dark");
  }, [setTheme, theme]);

  const value = useMemo(
    () => ({ theme, toggleTheme, setTheme }),
    [theme, toggleTheme, setTheme]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return ctx;
}
