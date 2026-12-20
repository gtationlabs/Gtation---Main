"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/cn";
import { DEFAULT_THEME, THEME_COLOR, THEME_STORAGE_KEY, type Theme } from "@/lib/theme";

const readTheme = (): Theme => {
  const current = document.documentElement.dataset.theme;
  return current === "light" || current === "dark" ? current : DEFAULT_THEME;
};

const applyTheme = (theme: Theme) => {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[theme]);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Private mode or storage disabled: the choice lasts until the page reloads.
  }
};

/**
 * Light/dark switch: a pill with a sun and a moon; the green knob sits on the active theme.
 * Server markup shows the default theme; the real one is read after mount.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>(DEFAULT_THEME);

  useEffect(() => setTheme(readTheme()), []);

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => {
        const next: Theme = isDark ? "light" : "dark";
        applyTheme(next);
        setTheme(next);
      }}
      className={cn(
        "relative inline-flex h-10 w-[76px] shrink-0 items-center justify-between rounded-pill border border-line-dark bg-glass px-[11px] backdrop-blur-md transition-colors",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute top-1 left-1 size-8 rounded-full bg-theme shadow-card transition-transform duration-300",
          isDark && "translate-x-9",
        )}
      />
      <Sun aria-hidden className={cn("relative size-4", isDark ? "opacity-60" : "text-on-theme")} />
      <Moon
        aria-hidden
        className={cn("relative size-4", isDark ? "text-on-theme" : "opacity-60")}
      />
    </button>
  );
}
