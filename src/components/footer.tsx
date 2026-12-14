import { useMemo } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslation } from "react-i18next";

function FooterContent({ lang }: { lang: "fr" | "en" }) {
  const { i18n } = useTranslation();
  const t = useMemo(() => i18n.getFixedT(lang), [i18n, lang]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 3 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -3 }}
      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-1 text-xs text-muted min-[400px]:flex-row min-[400px]:items-center min-[400px]:justify-between">
      <span>{t("footer.rights")}</span>
      <span>{t("footer.location")}</span>
    </motion.div>
  );
}

export default function Footer() {
  const { i18n } = useTranslation();
  const currentLang: "fr" | "en" = i18n.language?.startsWith("en")
    ? "en"
    : "fr";

  return (
    <footer className="note-column mt-16 pb-[max(4rem,calc(env(safe-area-inset-bottom)+3.5rem))] sm:mt-20 sm:pb-14">
      <div className="border-t border-line pt-5 sm:pt-6">
        <AnimatePresence mode="wait" initial={false}>
          <FooterContent key={currentLang} lang={currentLang} />
        </AnimatePresence>
      </div>
    </footer>
  );
}
