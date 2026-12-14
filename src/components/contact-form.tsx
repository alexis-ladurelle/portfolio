import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslation } from "react-i18next";
import {
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "./icons.tsx";

const EMAIL = "alexis.ladurelle.pro@gmail.com";

export default function ContactForm({ lang }: { lang?: "fr" | "en" }) {
  const { t: defaultT, i18n } = useTranslation();
  const t = useMemo(
    () => (lang ? i18n.getFixedT(lang) : defaultT),
    [defaultT, i18n, lang]
  );
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      <h2
        id="contact-heading"
        className="text-lg font-bold tracking-tight text-balance text-heading sm:text-xl">
        {t("contact.heading")}
      </h2>

      <p className="text-base leading-relaxed text-body">{t("contact.desc")}</p>

      <p className="text-base font-medium wrap-anywhere text-heading">
        {EMAIL}
      </p>

      <div className="grid grid-cols-2 gap-2 min-[520px]:flex min-[520px]:flex-wrap min-[520px]:items-center min-[520px]:gap-2.5">
        <a href={`mailto:${EMAIL}`} className="btn-accent">
          <MailIcon width={15} height={15} />
          <span>{t("contact.sendEmail")}</span>
        </a>

        <button
          type="button"
          onClick={() => void handleCopyEmail()}
          className="btn-minimal">
          <span className="inline-grid place-items-center">
            <span
              aria-hidden="true"
              className="invisible pointer-events-none inline-flex items-center gap-1.5 select-none [grid-area:1/1] sm:gap-2">
              <CopyIcon width={15} height={15} />
              <span>{t("contact.copyEmail")}</span>
            </span>
            <span
              aria-hidden="true"
              className="invisible pointer-events-none inline-flex items-center gap-1.5 select-none [grid-area:1/1] sm:gap-2">
              <CheckIcon width={15} height={15} />
              <span>{t("contact.copiedEmail")}</span>
            </span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? "copied" : "copy"}
                initial={{ opacity: 0, y: -2 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 2 }}
                transition={{ duration: 0.13, ease: "easeOut" }}
                className="inline-flex items-center justify-center gap-1.5 [grid-area:1/1] sm:gap-2">
                {copied ? (
                  <CheckIcon width={15} height={15} className="text-accent" />
                ) : (
                  <CopyIcon width={15} height={15} />
                )}
                <span>
                  {copied ? t("contact.copiedEmail") : t("contact.copyEmail")}
                </span>
              </motion.span>
            </AnimatePresence>
          </span>
        </button>

        <a
          href="https://github.com/alexis-ladurelle"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-minimal">
          <GitHubIcon width={15} height={15} />
          <span>GitHub</span>
        </a>

        <a
          href="https://www.linkedin.com/in/alexis-ladurelle/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-minimal">
          <LinkedInIcon width={15} height={15} />
          <span>LinkedIn</span>
        </a>

        <span className="sr-only" aria-live="polite">
          {copied ? `${EMAIL} — ${t("contact.copiedEmail")}` : ""}
        </span>
      </div>
    </div>
  );
}
