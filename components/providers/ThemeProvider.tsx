"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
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
const themeListeners = new Set<() => void>();

function subscribeThemeStore(listener: () => void): () => void {
  themeListeners.add(listener);
  return () => {
    themeListeners.delete(listener);
  };
}

function getThemeSnapshot(): ThemePolarity {
  if (typeof document === "undefined") return "light";
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getThemeServerSnapshot(): ThemePolarity {
  return "light";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(
    subscribeThemeStore,
    getThemeSnapshot,
    getThemeServerSnapshot
  );

  // Align initial WebGL mix once on mount with whatever dataset.theme the inline init script applied
  useEffect(() => {
    const initial = getThemeSnapshot();
    const mix = initial === "dark" ? 1 : 0;
    scrollTelemetry.themeMix = mix;
    scrollTelemetry.targetThemeMix = mix;
  }, []);

  const setTheme = useCallback((next: ThemePolarity) => {
    document.documentElement.dataset.theme = next;
    scrollTelemetry.targetThemeMix = next === "dark" ? 1 : 0;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures in restricted contexts
    }
    themeListeners.forEach((listener) => listener());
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
