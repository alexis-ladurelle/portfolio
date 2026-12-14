import { createContext, use } from "react";

export type Theme = "dark" | "light";

export interface ThemeContextValue {
  state: {
    theme: Theme;
  };
  actions: {
    toggleTheme: () => void;
  };
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);

export function useTheme(): ThemeContextValue {
  const ctx = use(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return ctx;
}
