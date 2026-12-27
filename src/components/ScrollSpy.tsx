"use client";

import { useEffect } from "react";

/**
 * Marks the primary-nav link of the section currently in view with
 * `aria-current="location"`. Uses the same geometric rule as LanguageSwitch:
 * the last section whose top has crossed the upper 38% of the viewport, or
 * the last visible section when scrolled to the bottom of the page.
 * Progressive enhancement only: without JavaScript the nav simply has no active state.
 */
export function ScrollSpy() {
  useEffect(() => {
    const links = Array.from(
      document.querySelectorAll<HTMLAnchorElement>("a[data-spy]"),
    );
    const items = links
      .map((a) => {
        const id = a.getAttribute("href")?.replace(/^#/, "");
        const el = id ? document.getElementById(id) : null;
        return el ? { el, a } : null;
      })
      .filter(
        (item): item is { el: HTMLElement; a: HTMLAnchorElement } =>
          item !== null,
      );
    if (!items.length) return;

    let raf = 0;
    const sync = () => {
      raf = 0;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      const threshold = window.innerHeight * (atBottom ? 0.92 : 0.38);
      let active: HTMLAnchorElement | null = null;
      for (const { el, a } of items) {
        if (el.getBoundingClientRect().top <= threshold) active = a;
      }
      for (const { a } of items) {
        if (a === active) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      }
    };

    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(sync);
    };

    sync();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return null;
}
