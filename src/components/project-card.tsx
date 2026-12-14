import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslation } from "react-i18next";
import type { ProjectPreviewAsset } from "./i18n.ts";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  ExpandIcon,
} from "./icons.tsx";

interface ProjectPreviewProps {
  title: string;
  baseUrl: string;
  previews: readonly ProjectPreviewAsset[];
  lang?: "fr" | "en";
}

export default function ProjectCard({
  title,
  baseUrl,
  previews,
  lang,
}: ProjectPreviewProps) {
  const { t: defaultT, i18n } = useTranslation();
  const t = useMemo(
    () => (lang ? i18n.getFixedT(lang) : defaultT),
    [defaultT, i18n, lang]
  );
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);

  if (previews.length === 0) return null;

  const total = previews.length;
  const hasMultiple = total > 1;
  const safeIndex = index < total ? index : 0;
  const current = previews[safeIndex];

  const openPreview = () => {
    setIndex(0);
    dialogRef.current?.showModal();
  };

  const closePreview = () => {
    dialogRef.current?.close();
  };

  const goPrev = () => {
    setIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setIndex((prev) => (prev + 1) % total);
  };

  const handleDialogClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      closePreview();
    }
  };

  const handleDialogKeyDown = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (!hasMultiple) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={openPreview}
        className="focus-ring hit-target-y inline-flex h-8 items-center gap-1.5 rounded-md border border-control bg-surface px-2.5 text-xs font-medium text-heading transition-colors hover:border-accent hover:bg-hover active:opacity-85 sm:h-9 sm:px-3">
        <ExpandIcon width={13} height={13} />
        <span>{t("projects.expandPreview")}</span>
      </button>

      <dialog
        ref={dialogRef}
        onClick={handleDialogClick}
        onKeyDown={handleDialogKeyDown}
        aria-label={`${t("projects.previewDialogLabel")} : ${title}`}
        className="m-auto max-h-[92vh] w-[calc(100vw-1.5rem)] rounded-lg border border-line bg-canvas p-0 text-body shadow-2xl sm:w-[min(94vw,60rem)]">
        <div className="flex items-center justify-between gap-3 border-b border-line px-3.5 py-2.5 sm:px-5 sm:py-3">
          <p className="truncate text-xs font-bold text-heading sm:text-sm">
            {title}
          </p>
          <button
            type="button"
            onClick={closePreview}
            aria-label={t("projects.closePreview")}
            className="focus-ring hit-target-44 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-control bg-surface text-muted transition-colors hover:border-accent hover:text-heading active:opacity-80 sm:h-9 sm:w-9">
            <CloseIcon width={15} height={15} />
          </button>
        </div>

        <div className="flex max-h-[calc(92vh-7.5rem)] justify-center overflow-auto bg-surface p-3 sm:p-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={current.file}
              src={`${baseUrl}${current.file}`}
              alt={current.alt}
              width={current.width}
              height={current.height}
              loading="lazy"
              decoding="async"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="max-h-[72vh] w-auto rounded border border-line object-contain"
            />
          </AnimatePresence>
        </div>

        {hasMultiple || current.caption ? (
          <div className="flex items-center justify-between gap-3 border-t border-line px-3.5 py-2.5 sm:px-5">
            <p
              aria-live="polite"
              className="min-w-0 text-xs leading-snug text-muted">
              {current.caption ?? ""}
            </p>

            {hasMultiple ? (
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={t("projects.prevPreview")}
                  className="focus-ring hit-target-y inline-flex h-8 w-8 items-center justify-center rounded-md border border-control bg-surface text-muted transition-colors hover:border-accent hover:text-heading active:opacity-80 sm:h-9 sm:w-9">
                  <ChevronLeftIcon width={15} height={15} />
                </button>
                <span className="min-w-8 text-center text-xs font-medium tabular-nums text-muted">
                  {safeIndex + 1} / {total}
                </span>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={t("projects.nextPreview")}
                  className="focus-ring hit-target-y inline-flex h-8 w-8 items-center justify-center rounded-md border border-control bg-surface text-muted transition-colors hover:border-accent hover:text-heading active:opacity-80 sm:h-9 sm:w-9">
                  <ChevronRightIcon width={15} height={15} />
                </button>
              </div>
            ) : null}
          </div>
        ) : null}
      </dialog>
    </>
  );
}
