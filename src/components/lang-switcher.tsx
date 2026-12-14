import { AnimatePresence, motion } from "motion/react";
import { useTranslation } from "react-i18next";

export default function LangSwitcher() {
  const { t, i18n: i18nInstance } = useTranslation();
  const currentLang = i18nInstance.language?.startsWith("en") ? "en" : "fr";
  const nextLang = currentLang === "fr" ? "en" : "fr";

  return (
    <button
      type="button"
      onClick={() => {
        void i18nInstance.changeLanguage(nextLang);
      }}
      aria-label={t("nav.toggleLang")}
      title={nextLang === "en" ? "English" : "Français"}
      className="focus-ring hit-target-44 inline-flex h-8 min-w-8 items-center justify-center rounded-md px-2 text-xs font-semibold tracking-wide text-muted transition-colors duration-150 hover:bg-surface hover:text-heading active:opacity-80 sm:h-9 sm:min-w-9">
      <span className="relative inline-flex items-center justify-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={currentLang}
            initial={{ opacity: 0, y: -3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 3 }}
            transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block">
            {currentLang.toUpperCase()}
          </motion.span>
        </AnimatePresence>
      </span>
    </button>
  );
}
