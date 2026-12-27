"use client";

import { Fragment, type MouseEvent } from "react";
import { htmlLang, localeName, locales, type Locale } from "@/content/i18n";

/** Homepage anchors, in page order, that a language switch carries across. */
const SECTION_IDS = [
  "work",
  "evaluation",
  "research",
  "hair",
  "citation",
  "contact",
];

/**
 * The section the visitor is reading: the last one whose top has reached the
 * upper 40% of the viewport (anchor jumps land there because of scroll-margin),
 * or, at the very bottom of the page, the last one that is visible at all.
 */
function sectionInView(): string | null {
  const atBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 2;
  const limit = window.innerHeight * (atBottom ? 1 : 0.4);
  let current: string | null = null;
  for (const id of SECTION_IDS) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= limit) current = id;
  }
  return current;
}

/**
 * Compact `EN / 中文` switch. The active language is plain text marked
 * `aria-current`; the other one is an ordinary link to the equivalent page, so
 * it works without JavaScript. On the homepage (`keepSection`) the click adds
 * the section in view, so `/#research` and `/en#research` map to each other.
 */
export function LanguageSwitch({
  current,
  href,
  label,
  title,
  keepSection = false,
}: {
  current: Locale;
  /** Equivalent page in the other language, without a hash. */
  href: string;
  /** Accessible name of the switch, in the current language. */
  label: string;
  /** Tooltip on the link, written in the target language. */
  title: string;
  keepSection?: boolean;
}) {
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (keepSection) {
      const hash = location.hash.slice(1);
      const id =
        ["hair", "citation"].includes(hash) && document.getElementById(hash)
          ? hash
          : sectionInView();
      e.currentTarget.href = id ? `${href}#${id}` : href;
    }
  };

  return (
    <nav
      aria-label={label}
      data-language-switch
      className="flex items-center gap-1.5 text-sm font-semibold"
    >
      {locales.map((locale, i) => (
        <Fragment key={locale}>
          {i > 0 ? (
            <span aria-hidden className="text-line-strong">
              /
            </span>
          ) : null}
          {locale === current ? (
            <span
              aria-current="true"
              lang={htmlLang[locale]}
              className="px-1 py-2 text-ink"
            >
              {localeName[locale]}
            </span>
          ) : (
            <a
              href={href}
              hrefLang={htmlLang[locale]}
              lang={htmlLang[locale]}
              title={title}
              onClick={onClick}
              className="px-1 py-2 text-muted underline decoration-transparent underline-offset-4 transition-colors hover:text-accent-strong hover:decoration-accent"
            >
              {localeName[locale]}
            </a>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
