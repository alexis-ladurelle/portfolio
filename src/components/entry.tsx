import type { ReactNode } from "react";

export function EntryRoot({ children }: { children: ReactNode }) {
  return <article className="space-y-3.5">{children}</article>;
}

export function EntryHeader({
  title,
  subtitle,
  meta,
}: {
  title: string;
  subtitle?: string;
  meta: string;
}) {
  return (
    <div className="flex flex-col gap-0.5 min-[480px]:flex-row min-[480px]:items-baseline min-[480px]:justify-between min-[480px]:gap-4">
      <h3 className="text-base font-bold tracking-tight text-balance text-heading sm:text-lg">
        {title}
        {subtitle ? (
          <span className="font-normal text-muted">, {subtitle}</span>
        ) : null}
      </h3>
      <span className="shrink-0 text-xs font-medium tabular-nums text-muted sm:text-sm">
        {meta}
      </span>
    </div>
  );
}

export function EntrySummary({ children }: { children: ReactNode }) {
  return <p className="text-base leading-relaxed text-body">{children}</p>;
}

export function EntryHighlights({
  items,
  tone = "muted",
}: {
  items: readonly string[];
  tone?: "body" | "muted";
}) {
  if (items.length === 0) return null;
  const textTone = tone === "body" ? "text-body" : "text-muted";

  return (
    <ul className={`space-y-1.5 text-sm leading-relaxed ${textTone}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <span
            aria-hidden="true"
            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function EntryTags({ tags }: { tags: readonly string[] }) {
  if (tags.length === 0) return null;

  return (
    <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded bg-tag-bg px-2.5 py-0.5 text-xs font-medium text-tag-ink">
          {tag}
        </li>
      ))}
    </ul>
  );
}

export function EntryFooter({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
      {children}
    </div>
  );
}
