import type { ReactNode } from "react";
import type { Heading } from "@/content/site";

/** The one outer alignment system: 1280px max, 20 / 40px gutters. */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto w-full max-w-7xl px-5 sm:px-6 md:px-10 ${className}`}
    >
      {children}
    </div>
  );
}

/** Chinese phrases join without a word space ("研究。构建。决策。"). */
const endsInCjk = (text: string) =>
  /[\u3000-\u303f\u4e00-\u9fff\uff00-\uffef]$/.test(text);

/** Heading with the second phrase in the accent colour. */
export function AccentHeading({ heading }: { heading: Heading }) {
  return (
    <>
      {heading.lead}
      {endsInCjk(heading.lead) ? "" : " "}
      <span className="text-accent">{heading.accent}</span>
    </>
  );
}

/**
 * Shared section opening, identical in every section:
 * ink rule · numbered sentence-case label · H2 (left) · intro (right on desktop).
 */
export function SectionHeader({
  id,
  index,
  label,
  heading,
  intro,
}: {
  id: string;
  index: string;
  label: string;
  heading: Heading;
  intro?: ReactNode;
}) {
  return (
    <header
      data-motion="head"
      className="section-head border-t-[1.5px] border-ink pt-5 md:pt-7"
    >
      <p className="type-label flex items-baseline gap-3">
        <span className="font-mono text-xs font-medium text-muted">
          {index}
        </span>
        {label}
      </p>
      <div className="mt-4 grid gap-x-10 gap-y-5 md:mt-5 lg:grid-cols-12 lg:items-end">
        <h2 id={id} className="type-h2 lowercase lg:col-span-7">
          <AccentHeading heading={heading} />
        </h2>
        {intro ? (
          <div className="max-w-[36rem] text-base leading-relaxed text-muted md:text-[1.0625rem] lg:col-span-5 lg:pb-1.5">
            {intro}
          </div>
        ) : null}
      </div>
    </header>
  );
}

/** Case-study tags (case pages only; restyled through tokens). */
export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li
          key={t}
          className="rounded-full border border-line px-2.5 py-0.5 font-mono text-xs text-muted"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

export function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

/**
 * Link-direction convention used site-wide:
 * ↗ leaves the site (new tab) · → another page on this site · ↓ downloads a file.
 * In-page anchors carry no glyph.
 */
export function LinkGlyph({
  href,
  download,
  newTab,
}: {
  href: string;
  download?: boolean;
  newTab: string;
}) {
  if (download)
    return (
      <span aria-hidden className="link-glyph" data-dir="down">
        ↓
      </span>
    );
  if (isExternal(href)) {
    return (
      <>
        <span aria-hidden className="link-glyph" data-dir="out">
          ↗
        </span>
        <span className="sr-only">{newTab}</span>
      </>
    );
  }
  if (href.startsWith("/"))
    return (
      <span aria-hidden className="link-glyph" data-dir="next">
        →
      </span>
    );
  return null;
}

export function externalProps(href: string) {
  return isExternal(href)
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
}

/** Host name shown under live links so the destination is legible before clicking. */
export function hostOf(href: string) {
  return isExternal(href) ? new URL(href).hostname.replace(/^www\./, "") : null;
}
