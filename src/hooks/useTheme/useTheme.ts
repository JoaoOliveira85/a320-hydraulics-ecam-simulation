import { useSyncExternalStore } from "react";
import { useMediaQuery } from "../useMediaQuery";

export type Theme = "light" | "dark" | "contrast";
export type ThemeChoice = "auto" | Theme;

export const THEME_CHOICES: ThemeChoice[] = [
  "auto",
  "light",
  "dark",
  "contrast",
];

// The script in index.html reads the same key before the first paint.
const STORAGE_KEY = "a320:theme";

const loadChoice = (): ThemeChoice => {
  try {
    const kept = localStorage.getItem(STORAGE_KEY);
    return THEME_CHOICES.find((choice) => choice === kept) ?? "auto";
  } catch {
    return "auto";
  }
};

let currentChoice = loadChoice();
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const setThemeChoice = (choice: ThemeChoice) => {
  currentChoice = choice;
  try {
    if (choice === "auto") localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // Storage is blocked: the choice lasts until the page is closed.
  }
  listeners.forEach((listener) => listener());
};

/** The user's choice, and the theme it gives: "auto" follows the system. */
export const useTheme = (): { choice: ThemeChoice; theme: Theme } => {
  const choice = useSyncExternalStore(subscribe, () => currentChoice);
  const prefersDark = useMediaQuery("(prefers-color-scheme: dark)");
  if (choice !== "auto") return { choice, theme: choice };
  return { choice, theme: prefersDark ? "dark" : "light" };
};
