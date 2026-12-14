import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { ChevronUpIcon } from "./icons.tsx";

export default function ToTopBtn() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = document.documentElement.scrollTop > 360;
      setVisible((prev) => (prev !== next ? next : prev));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="pointer-events-none fixed right-0 bottom-[max(1rem,env(safe-area-inset-bottom))] left-0 z-40 mx-auto flex w-full max-w-2xl justify-end px-4 min-[400px]:px-5 sm:bottom-6 sm:px-8"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.16, ease: "easeOut" }}>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label={t("footer.backToTop")}
            className="focus-ring hit-target-44 pointer-events-auto inline-flex h-8 w-8 items-center justify-center rounded-md border border-control bg-surface/95 text-muted shadow-sm backdrop-blur-sm transition-colors duration-150 hover:border-accent hover:text-heading active:opacity-80 sm:h-9 sm:w-9">
            <ChevronUpIcon width={15} height={15} />
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
