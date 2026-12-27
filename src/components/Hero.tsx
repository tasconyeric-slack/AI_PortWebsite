import type { CSSProperties } from "react";
import type { Locale } from "@/content/i18n";
import { getContent, type SiteContent, type SystemEntry } from "@/content/site";
import { Inline } from "@/lib/inline";
import {
  AccentHeading,
  Container,
  LinkGlyph,
  externalProps,
  hostOf,
} from "./shared";

export function Hero({ locale }: { locale: Locale }) {
  const { hero, ui } = getContent(locale);
  const s = hero.systems;
  const live = s.items.filter((i) => i.kind === "live").length;
  return (
    <section id="top" aria-labelledby="hero-title" className="relative">
      <Container className="grid gap-10 pb-14 pt-8 md:pb-20 md:pt-16 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-24 lg:pt-20">
        <div className="lg:col-span-7">
          <p
            className="type-label hero-in"
            style={{ "--i": 0 } as CSSProperties}
          >
            {hero.positioning}
          </p>
          <h1
            id="hero-title"
            className="type-h1 hero-in mt-5 lowercase md:mt-6"
            style={{ "--i": 1 } as CSSProperties}
          >
            <AccentHeading heading={hero.heading} />
          </h1>
          <div
            className="type-lead hero-in mt-6 max-w-[35rem] space-y-3 sm:space-y-4 md:mt-8"
            style={{ "--i": 2 } as CSSProperties}
          >
            {hero.summary.split("\n\n").map((paragraph) => (
              <p key={paragraph}>
                <Inline text={paragraph} />
              </p>
            ))}
          </div>
          <div
            className="hero-in mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 md:mt-10"
            style={{ "--i": 3 } as CSSProperties}
          >
            <a href={hero.primaryCta.href} className="btn btn-primary">
              {hero.primaryCta.label}
            </a>
            {hero.secondaryCta ? (
              <a
                href={hero.secondaryCta.href}
                className="link py-2 text-[0.9375rem]"
              >
                {hero.secondaryCta.label}
              </a>
            ) : null}
          </div>
        </div>

        <aside
          aria-labelledby="systems-title"
          className="hero-in lg:col-span-5"
          style={{ "--i": 4 } as CSSProperties}
        >
          <div className="overflow-hidden rounded-[var(--radius-md)] border border-line-strong bg-surface shadow-[0_18px_40px_-28px_rgba(28,35,40,0.35)]">
            <div className="flex items-baseline justify-between gap-4 bg-panel px-5 py-4 md:px-6">
              <h2
                id="systems-title"
                className="text-[0.9375rem] font-bold text-panel-ink"
              >
                {s.label}
              </h2>
              <p className="type-meta text-panel-muted">
                {s.count(live, s.items.length - live)}
              </p>
            </div>
            <ul>
              {s.items.map((item, i) => (
                <SystemRow
                  key={item.href}
                  item={item}
                  index={i}
                  systems={s}
                  ui={ui}
                />
              ))}
            </ul>
          </div>
        </aside>
      </Container>
    </section>
  );
}

function SystemRow({
  item,
  index,
  systems: s,
  ui,
}: {
  item: SystemEntry;
  index: number;
  systems: SiteContent["hero"]["systems"];
  ui: SiteContent["ui"];
}) {
  const host = hostOf(item.href);
  return (
    <li className="border-t border-line first:border-t-0">
      <a
        href={item.href}
        {...externalProps(item.href)}
        className="system-row group grid grid-cols-[1.6rem_minmax(0,1fr)] gap-x-3 px-5 py-3.5 transition-colors hover:bg-accent-wash focus-visible:-outline-offset-2 md:px-6 md:py-4"
      >
        <span className="system-idx type-meta pt-0.5">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="min-w-0">
          <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
            <span className="text-[1rem] font-bold leading-snug text-ink transition-colors group-hover:text-accent-strong">
              {item.name}
            </span>
            <span className="flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-muted">
              <span
                aria-hidden
                className={`inline-block size-2 rounded-full ${item.kind === "live" ? "live-dot bg-accent" : "border-[1.5px] border-muted"}`}
              />
              {item.kind === "live" ? s.liveLabel : s.caseLabel}
            </span>
          </span>
          <span className="mt-1 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <span className="text-sm leading-snug text-muted">{item.note}</span>
            <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium text-accent underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-accent">
              {host ?? ui.readOnSite}
              <LinkGlyph href={item.href} newTab={ui.newTab} />
            </span>
          </span>
        </span>
      </a>
    </li>
  );
}
