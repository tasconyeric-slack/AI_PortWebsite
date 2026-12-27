"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import type { Locale } from "@/content/i18n";
import { diagrams } from "@/content/diagrams";

/*
 * Interactive homepage schematics, built in semantic HTML so they reflow cleanly
 * on every width. Each diagram assembles sequentially on viewport entry
 * (`data-motion="diagram"`) and allows direct inspection of the underlying
 * mechanism without inventing metrics or outcomes.
 */

function Stage({
  n,
  title,
  detail,
  tone,
  last,
  children,
}: {
  n: number;
  title: string;
  detail?: string;
  tone: "light" | "dark";
  last?: boolean;
  children?: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <li
      style={{ "--s": n - 1 } as CSSProperties}
      className="seq-stage relative grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 sm:gap-x-4"
    >
      <div className="flex flex-col items-center">
        <span
          className={`grid size-8 place-items-center rounded-full border font-mono text-xs font-semibold ${
            dark
              ? "border-panel-accent text-panel-accent"
              : "border-accent bg-surface text-accent"
          }`}
        >
          {String(n).padStart(2, "0")}
        </span>
        {!last ? (
          <span
            aria-hidden
            className={`seq-line mt-1 w-px flex-1 ${dark ? "bg-panel-line" : "bg-line-strong"}`}
          />
        ) : null}
      </div>
      <div className={last ? "pb-0" : "pb-7"}>
        <p
          className={`pt-1 text-[0.9375rem] font-bold leading-snug ${dark ? "text-panel-ink" : "text-ink"}`}
        >
          {title}
        </p>
        {detail ? (
          <p
            className={`mt-1 text-sm leading-relaxed ${dark ? "text-panel-muted" : "text-muted"}`}
          >
            {detail}
          </p>
        ) : null}
        {children ? <div className="mt-3.5">{children}</div> : null}
      </div>
    </li>
  );
}

function CaptionBar({
  caption,
  hint,
  tone,
}: {
  caption: string;
  hint: string;
  tone: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <p className={`type-meta eyebrow-meta ${dark ? "text-panel-muted" : ""}`}>
        {caption}
      </p>
      <p
        className={`text-xs font-medium ${dark ? "text-panel-accent/90" : "text-accent"}`}
      >
        {hint}
      </p>
    </div>
  );
}

/* ---------- Evidence review ---------- */

export function ThesisDiagram({ locale }: { locale: Locale }) {
  const m = diagrams(locale).thesis;
  const [routed, setRouted] = useState(m.routedTo);
  const [decision, setDecision] = useState(0);
  const hint = locale === "zh" ? "选择一条假设" : "Click an assumption";

  return (
    <figure
      data-motion="diagram"
      className="flex flex-col rounded-[var(--radius-lg)] border border-line-strong bg-accent-wash p-6 sm:p-8 lg:p-10"
    >
      <CaptionBar caption={m.caption} hint={hint} tone="light" />
      <ol className="mt-7 lg:my-6">
        <Stage
          n={1}
          title={m.steps[0].title}
          detail={m.steps[0].detail}
          tone="light"
        >
          <div className="grid grid-cols-3 gap-2">
            {m.assumptions.map((a, i) => {
              const selected = a.id === routed;
              return (
                <button
                  key={a.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setRouted(a.id)}
                  style={{ "--i": i } as CSSProperties}
                  className={`seq-chip diag-btn cursor-pointer rounded-[var(--radius-sm)] border px-2.5 py-2 text-left ${
                    selected
                      ? "border-accent bg-surface shadow-[0_0_0_1px_var(--accent)]"
                      : "border-line-strong bg-surface/85 hover:border-accent/70 hover:bg-surface"
                  }`}
                >
                  <span className="flex items-center justify-between gap-1">
                    <span
                      className={`font-mono text-xs font-semibold ${selected ? "text-accent" : "text-ink"}`}
                    >
                      {a.id}
                    </span>
                    <span
                      aria-hidden
                      className={`size-1.5 rounded-full transition-colors ${selected ? "bg-accent" : "bg-line-strong"}`}
                    />
                  </span>
                  <span className="mt-0.5 block text-xs leading-snug text-muted">
                    {a.label}
                  </span>
                </button>
              );
            })}
          </div>
        </Stage>

        <Stage
          n={2}
          title={m.steps[1].title}
          detail={m.steps[1].detail}
          tone="light"
        >
          {/* Column-aligned routing signal pointing directly to the affected assumption. */}
          <div className="mb-1.5 grid grid-cols-3 gap-2" aria-hidden>
            {m.assumptions.map((a) => {
              const hit = a.id === routed;
              return (
                <div key={a.id} className="flex justify-center">
                  <span
                    className={`font-mono text-xs leading-none transition-all duration-200 ${
                      hit
                        ? "translate-y-0 text-accent opacity-100"
                        : "-translate-y-1 text-line-strong opacity-25"
                    }`}
                  >
                    ↓
                  </span>
                </div>
              );
            })}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {m.assumptions.map((a, i) => {
              const hit = a.id === routed;
              return (
                <button
                  key={a.id}
                  type="button"
                  aria-pressed={hit}
                  onClick={() => setRouted(a.id)}
                  style={{ "--i": i } as CSSProperties}
                  className={`seq-chip diag-btn relative cursor-pointer rounded-[var(--radius-sm)] border px-2.5 py-2 text-left ${
                    hit
                      ? "seq-hit-pulse border-accent bg-surface shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent)_14%,transparent)]"
                      : "border-dashed border-line-strong bg-transparent hover:border-accent/60 hover:bg-surface/60"
                  }`}
                >
                  <span
                    className={`block font-mono text-xs font-semibold ${hit ? "text-accent" : "text-muted"}`}
                  >
                    {a.id}
                  </span>
                  <span
                    className={`mt-0.5 block text-xs leading-snug ${hit ? "font-semibold text-accent-strong" : "text-muted"}`}
                  >
                    {hit ? m.touchedLabel : m.untouchedLabel}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-sm text-accent" aria-live="polite">
            {m.routingNote(routed)}
          </p>
        </Stage>

        <Stage
          n={3}
          title={m.steps[2].title}
          detail={m.steps[2].detail}
          tone="light"
          last
        >
          <div className="flex flex-wrap gap-1.5">
            {m.decisions.map((d, i) => {
              const active = i === decision;
              return (
                <button
                  key={d}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDecision(i)}
                  style={{ "--i": i } as CSSProperties}
                  className={`seq-chip diag-btn cursor-pointer rounded-[var(--radius-sm)] border px-2.5 py-1 font-mono text-xs font-medium ${
                    active
                      ? "border-accent bg-accent text-surface"
                      : "border-line-strong bg-surface text-ink hover:border-accent"
                  }`}
                >
                  {d}
                </button>
              );
            })}
          </div>
        </Stage>
      </ol>
      <figcaption className="seq-foot mt-8 border-t border-line-strong pt-4 text-sm font-semibold text-accent-strong">
        {m.footnote} · {m.decisions[decision]}
      </figcaption>
    </figure>
  );
}

/* ---------- Research checks ---------- */

export function MacroDiagram({ locale }: { locale: Locale }) {
  const m = diagrams(locale).macro;
  const [tier, setTier] = useState(0);
  const hint = locale === "zh" ? "选择核对步骤" : "Select a check";

  return (
    <figure
      data-motion="diagram"
      className="flex flex-col rounded-[var(--radius-lg)] bg-panel p-6 text-panel-ink sm:p-8 lg:p-10"
    >
      <CaptionBar caption={m.caption} hint={hint} tone="dark" />
      <ol className="mt-7 lg:my-6">
        <Stage
          n={1}
          title={m.steps[0].title}
          detail={m.steps[0].detail}
          tone="dark"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span
              style={{ "--i": 0 } as CSSProperties}
              className="seq-chip rounded-[var(--radius-sm)] border border-panel-accent/70 bg-panel-line/35 px-3 py-1.5 font-mono text-xs font-semibold text-panel-ink"
            >
              H1
            </span>
            <span aria-hidden className="font-mono text-xs text-panel-muted">
              ↔
            </span>
            <span
              style={{ "--i": 1 } as CSSProperties}
              className="seq-chip rounded-[var(--radius-sm)] border border-panel-line px-3 py-1.5 font-mono text-xs font-semibold text-panel-ink"
            >
              H2
            </span>
            <span className="font-mono text-xs text-panel-muted">
              {m.statedFirst}
            </span>
          </div>
        </Stage>

        <Stage
          n={2}
          title={m.steps[1].title}
          detail={m.steps[1].detail}
          tone="dark"
        >
          <p className="flex flex-wrap items-center gap-x-1.5 gap-y-2">
            {m.provenance.map((p, i) => (
              <span
                key={p}
                style={{ "--i": i } as CSSProperties}
                className="seq-chip inline-flex items-center gap-1.5"
              >
                {i > 0 ? (
                  <span aria-hidden className="text-xs text-panel-accent">
                    →
                  </span>
                ) : null}
                <span className="rounded-[var(--radius-sm)] border border-panel-line bg-panel-line/20 px-2.5 py-1 font-mono text-xs text-panel-ink">
                  {p}
                </span>
              </span>
            ))}
          </p>
        </Stage>

        <Stage
          n={3}
          title={m.steps[2].title}
          detail={m.steps[2].detail}
          tone="dark"
          last
        >
          <div>
            <div className="grid grid-cols-3 overflow-clip rounded-[var(--radius-sm)] border border-panel-line">
              {m.scale.map((e, i) => {
                const selected = i === tier;
                const filled = i < tier;
                return (
                  <button
                    key={e}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setTier(i)}
                    style={{ "--i": i } as CSSProperties}
                    className={`seq-chip diag-btn cursor-pointer py-2 text-center font-mono text-xs font-semibold ${
                      i > 0 ? "border-l border-panel-line" : ""
                    } ${
                      selected
                        ? "bg-panel-accent text-panel"
                        : filled
                          ? "bg-panel-accent/20 text-panel-ink hover:bg-panel-accent/30"
                          : "text-panel-muted hover:bg-panel-line/35 hover:text-panel-ink"
                    }`}
                  >
                    {e}
                  </button>
                );
              })}
            </div>
            <div
              aria-hidden
              className="mt-2 h-0.5 w-full overflow-hidden rounded-full bg-panel-line/70"
            >
              <div
                className="h-full origin-left bg-panel-accent transition-transform duration-300"
                style={{ transform: `scaleX(${(tier + 1) / m.scale.length})` }}
              />
            </div>
          </div>
        </Stage>
      </ol>
      <figcaption className="seq-foot mt-8 border-t border-panel-line pt-4 text-sm font-semibold text-panel-accent">
        <span aria-live="polite">{m.notes[tier]}</span>
      </figcaption>
    </figure>
  );
}

/* ---------- LLM evaluation (applied research) ---------- */

export function EvaluationMethod({ locale }: { locale: Locale }) {
  const m = diagrams(locale).evaluation;
  const [focused, setFocused] = useState(1);
  const hint = locale === "zh" ? "点击对比两类失效" : "Click mode to compare";

  return (
    <figure
      data-motion="diagram"
      className="rounded-[var(--radius-lg)] border border-line-strong bg-surface p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p className="type-meta eyebrow-meta">{m.caption}</p>
        <p className="text-xs italic text-muted">{m.illustrative}</p>
      </div>
      <ol className="mt-6">
        <Stage
          n={1}
          title={m.steps[0].title}
          detail={m.steps[0].detail}
          tone="light"
        >
          <ul className="flex flex-wrap gap-1.5">
            {m.tasks.map((t, i) => (
              <li
                key={t}
                style={{ "--i": i } as CSSProperties}
                className="seq-chip rounded-full border border-line bg-paper/70 px-2.5 py-0.5 text-xs text-ink/85"
              >
                {t}
              </li>
            ))}
          </ul>
        </Stage>
        <Stage
          n={2}
          title={m.steps[1].title}
          detail={m.steps[1].detail}
          tone="light"
        />
        <Stage n={3} title={m.steps[2].title} detail={hint} tone="light">
          <div className="grid gap-2.5 sm:grid-cols-2">
            {m.failures.map((f, i) => {
              const active = i === focused;
              return (
                <button
                  key={f.label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFocused(i)}
                  style={{ "--i": i } as CSSProperties}
                  className={`seq-chip diag-btn relative cursor-pointer overflow-clip rounded-[var(--radius-sm)] border px-3.5 py-3 text-left ${
                    active
                      ? "border-accent bg-accent-wash shadow-[inset_0_2px_0_var(--accent)]"
                      : "border-line-strong bg-paper/50 hover:border-accent/60 hover:bg-surface"
                  }`}
                >
                  <span
                    className={`block text-sm font-bold ${active ? "text-accent-strong" : "text-ink"}`}
                  >
                    {f.label}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-muted">
                    {f.note}
                  </span>
                </button>
              );
            })}
          </div>
        </Stage>
        <Stage
          n={4}
          title={m.steps[3].title}
          detail={m.steps[3].detail}
          tone="light"
          last
        />
      </ol>
      <figcaption className="seq-foot mt-6 border-t border-line pt-4 text-sm leading-relaxed text-ink/85">
        <span aria-live="polite">{m.responses[focused]}</span>
      </figcaption>
    </figure>
  );
}
