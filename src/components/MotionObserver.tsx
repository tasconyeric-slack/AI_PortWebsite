"use client";

import { useEffect } from "react";

/**
 * Viewport-triggered editorial choreography ("Precision Editorial").
 *
 * Progressive enhancement contract:
 * - Server HTML never hides anything (no initial opacity: 0).
 * - Under `prefers-reduced-motion: reduce`, nothing is armed or animated.
 * - Only elements strictly below the initial fold are armed (`data-state="armed"`),
 *   so above-the-fold content never flashes.
 * - Elements trigger once when crossing comfortable viewing range, and a scroll
 *   safety pass ensures anchor jumps and bottom-of-page elements always settle to
 *   `data-state="in"`.
 */
export function MotionObserver() {
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return;

    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-motion]"),
    );
    const armed = new Set<HTMLElement>();
    const cutoff = window.innerHeight * 0.94;

    const reveal = (el: HTMLElement) => {
      el.dataset.state = "in";
      armed.delete(el);
    };

    for (const el of nodes) {
      if (el.getBoundingClientRect().top > cutoff) {
        el.dataset.state = "armed";
        armed.add(el);
      } else {
        el.dataset.state = "in";
      }
    }

    let io: IntersectionObserver | null = null;
    if (armed.size && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const target = entry.target as HTMLElement;
              reveal(target);
              io?.unobserve(target);
            }
          }
        },
        { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
      );
      for (const el of armed) io.observe(el);
    } else {
      for (const el of armed) reveal(el);
    }

    // Fallback reading progress variable for engines without CSS `animation-timeline: scroll()`.
    const supportsScrollTimeline =
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("animation-timeline", "scroll()");

    let raf = 0;
    const onScroll = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);

      if (!supportsScrollTimeline) {
        const p = Math.min(1, Math.max(0, window.scrollY / max));
        doc.style.setProperty("--scroll-p", p.toFixed(4));
      }

      if (!armed.size) return;
      const atBottom =
        window.innerHeight + window.scrollY >= doc.scrollHeight - 48;
      for (const el of Array.from(armed)) {
        const rect = el.getBoundingClientRect();
        // Reveal if we reached the bottom or jumped past this element via anchor navigation.
        if (atBottom || rect.top < window.innerHeight * 0.94) {
          reveal(el);
          io?.unobserve(el);
        }
      }
    };

    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(onScroll);
    };

    if (!supportsScrollTimeline) {
      document.documentElement.dataset.scrollFallback = "true";
      onScroll();
    }

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      io?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return null;
}
