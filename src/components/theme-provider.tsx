import { useEffect, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { ThemeContext, type Theme } from "./theme-context.ts";

const STORAGE_KEY = "al-theme:v1";

interface ViewTransitionLike {
  finished: Promise<void>;
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (updateCallback: () => void) => ViewTransitionLike;
};

function getInitialTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function applyDocumentTheme(next: Theme) {
  document.documentElement.dataset.theme = next;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", next === "light" ? "#fafafa" : "#161618");
  }
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore storage errors in private browsing
  }
}

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const fallbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
      }
    };
  }, []);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setTheme(next);
      applyDocumentTheme(next);
      return;
    }

    const doc = document as DocumentWithViewTransition;
    const root = document.documentElement;

    if (typeof doc.startViewTransition === "function") {
      root.dataset.themeTransition = "view";
      const transition = doc.startViewTransition(() => {
        flushSync(() => {
          setTheme(next);
        });
        applyDocumentTheme(next);
      });
      void transition.finished.finally(() => {
        if (root.dataset.themeTransition === "view") {
          delete root.dataset.themeTransition;
        }
      });
      return;
    }

    root.dataset.themeTransition = "css";
    setTheme(next);
    applyDocumentTheme(next);

    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
    }
    fallbackTimerRef.current = window.setTimeout(() => {
      if (root.dataset.themeTransition === "css") {
        delete root.dataset.themeTransition;
      }
      fallbackTimerRef.current = null;
    }, 260);
  };

  return (
    <ThemeContext value={{ state: { theme }, actions: { toggleTheme } }}>
      {children}
    </ThemeContext>
  );
}
