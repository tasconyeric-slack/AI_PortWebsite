"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import type { Link, SiteContent } from "@/content/site";

/**
 * Mobile navigation (below md).
 * Functional model from variant A (state toggle, Escape, scroll lock); restyled.
 * The panel opens *below* the sticky header so the wordmark and the toggle stay
 * visible, has an opaque paper background, traps Tab inside toggle + panel, and
 * returns focus to the toggle when it closes.
 */
export function MobileMenu({
  nav,
  cta: headerCta,
  ui,
}: {
  nav: Link[];
  cta: Link | null;
  ui: SiteContent["ui"];
}) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback((restoreFocus: boolean) => {
    setOpen(false);
    if (restoreFocus) buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close(true);
        return;
      }
      if (e.key !== "Tab" || !panelRef.current || !buttonRef.current) return;
      // The header's language switch stays visible above the panel, so it stays in the Tab cycle.
      const languages =
        buttonRef.current
          .closest("header")
          ?.querySelectorAll<HTMLElement>("[data-language-switch] a") ?? [];
      const items = [
        ...languages,
        buttonRef.current,
        ...panelRef.current.querySelectorAll<HTMLElement>("a"),
      ];
      const i = items.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey
        ? i <= 0
          ? items.length - 1
          : i - 1
        : i === items.length - 1
          ? 0
          : i + 1;
      e.preventDefault();
      items[next].focus();
    };
    // Close if the viewport grows past the mobile breakpoint while open.
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => mq.matches && close(false);

    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open, close]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-label={open ? ui.closeMenu : ui.openMenu}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="flex size-11 items-center justify-center rounded-[var(--radius-sm)] border border-ink bg-paper text-ink transition-colors hover:bg-ink hover:text-surface"
      >
        <svg
          aria-hidden
          viewBox="0 0 20 20"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          {open ? (
            <path d="M5 5l10 10M15 5L5 15" />
          ) : (
            <path d="M3 6h14M3 10h14M3 14h14" />
          )}
        </svg>
      </button>
      {open ? (
        <div
          id="mobile-menu"
          ref={panelRef}
          className="menu-in fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 flex flex-col overflow-y-auto border-t border-line bg-paper px-5 pb-8 pt-2 sm:px-6"
        >
          <nav aria-label={ui.mobileNav}>
            <ul>
              {nav.map((item, i) => (
                <li
                  key={item.href}
                  className="menu-item-in border-b border-line"
                  style={{ "--i": i } as CSSProperties}
                >
                  {/* Let the browser follow the anchor, then close; scroll lock is released first. */}
                  <a
                    href={item.href}
                    onClick={() => close(false)}
                    className="flex min-h-16 items-center py-3 text-ink transition-colors hover:text-accent-strong"
                  >
                    <span className="type-h4">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {headerCta ? (
            <a
              href={headerCta.href}
              onClick={() => close(false)}
              style={{ "--i": nav.length } as CSSProperties}
              className="menu-item-in btn btn-primary mt-8 w-full"
            >
              {headerCta.label}
            </a>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
