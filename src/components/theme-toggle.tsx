import { AnimatePresence, motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { MoonIcon, SunIcon } from "./icons.tsx";
import { useTheme } from "./theme-context.ts";

export default function ThemeToggle() {
  const { t } = useTranslation();
  const {
    state: { theme },
    actions: { toggleTheme },
  } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        theme === "dark" ? t("nav.switchToLight") : t("nav.switchToDark")
      }
      className="focus-ring hit-target-44 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted transition-colors duration-150 hover:bg-surface hover:text-heading active:opacity-80 sm:h-9 sm:w-9">
      <span className="relative inline-flex h-4 w-4 items-center justify-center">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={theme}
            initial={{ opacity: 0, rotate: -45, scale: 0.72 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 45, scale: 0.72 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center justify-center">
            {theme === "dark" ? (
              <SunIcon className="h-4 w-4" />
            ) : (
              <MoonIcon className="h-4 w-4" />
            )}
          </motion.span>
        </AnimatePresence>
      </span>
    </button>
  );
}
