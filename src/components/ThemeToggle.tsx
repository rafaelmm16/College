"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";

type ThemeMode = "light" | "system" | "dark";

const THEME_EVENT = "college-theme-change";

function readStoredTheme(): ThemeMode {
  if (typeof window === "undefined") return "system";
  try {
    const stored = localStorage.getItem("theme");
    if (stored === "light" || stored === "dark" || stored === "system") {
      return stored;
    }
  } catch {
    // ignore storage errors
  }
  return "system";
}

function applyTheme(mode: ThemeMode) {
  if (typeof window === "undefined") return;
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = mode === "dark" || (mode === "system" && prefersDark);
  document.documentElement.classList.toggle("dark", isDark);
  document.documentElement.dataset.themeMode = mode;
}

function subscribeTheme(callback: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === "theme") callback();
  };
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", handleStorage);
  };
}

const OPTIONS: Array<{
  value: ThemeMode;
  label: string;
  icon: typeof Sun;
}> = [
  { value: "light", label: "Modo claro", icon: Sun },
  { value: "system", label: "Seguir sistema", icon: Monitor },
  { value: "dark", label: "Modo escuro", icon: Moon },
];

export function ThemeToggle() {
  const mode = useSyncExternalStore<ThemeMode>(
    subscribeTheme,
    readStoredTheme,
    () => "system"
  );

  // React to OS color-scheme changes while in "system" mode
  useEffect(() => {
    applyTheme(mode);
    if (mode !== "system") return;

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleMediaChange = () => applyTheme("system");
    mediaQuery.addEventListener("change", handleMediaChange);
    return () => mediaQuery.removeEventListener("change", handleMediaChange);
  }, [mode]);

  const selectMode = (nextMode: ThemeMode) => {
    try {
      localStorage.setItem("theme", nextMode);
    } catch {
      // ignore storage errors
    }
    applyTheme(nextMode);
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  return (
    <div
      role="group"
      aria-label="Seletor de tema"
      className="inline-flex items-center rounded-xl border border-slate-200/90 bg-slate-100/80 p-0.5 dark:border-slate-800 dark:bg-slate-900/90"
    >
      {OPTIONS.map((option) => {
        const Icon = option.icon;
        const isActive = mode === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => selectMode(option.value)}
            aria-label={option.label}
            aria-pressed={isActive}
            title={option.label}
            className={`inline-flex h-7 w-7 items-center justify-center rounded-lg transition ${
              isActive
                ? "bg-white text-cyan-600 shadow-xs ring-1 ring-slate-200/80 dark:bg-slate-800 dark:text-cyan-300 dark:ring-cyan-500/30"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
          </button>
        );
      })}
    </div>
  );
}
