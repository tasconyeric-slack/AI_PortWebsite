import type { ReactNode } from "react";
export function ProductArticle({
  p,
  ps,
  diagram,
  actions,
}: {
  p: {
    slug: string;
    title: string;
    kind: string;
    summary: string;
    why: string;
  };
  ps: { flagshipLabel: string; whyLabel: string; problemLabel: string };
  diagram: ReactNode;
  actions: ReactNode;
}) {
  return (
    <article
      id={p.slug}
      aria-labelledby={`${p.slug}-title`}
      className="grid gap-6 border-t border-line pt-8 first:border-t-0 first:pt-0 md:gap-10 md:pt-12 lg:grid-cols-12"
    >
      <div data-motion="reveal" className="flex min-w-0 flex-col lg:col-span-5">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          <span className="type-label inline-flex items-center gap-2">
            <span
              aria-hidden
              className="inline-block size-2 rounded-full bg-accent"
            />
            {ps.flagshipLabel}
          </span>
          <span className="font-medium text-muted">{p.kind}</span>
        </p>
        <h3 id={`${p.slug}-title`} className="type-h3 mt-4 text-ink">
          {p.title}
        </h3>

        <p className="mt-4 text-sm font-semibold text-muted">
          {ps.problemLabel}
        </p>
        <p className="mt-2 text-base leading-7 text-ink">{p.summary}</p>

        {p.why ? (
          <div className="mt-6 border-l-2 border-accent pl-4">
            <p className="text-sm font-semibold text-muted">{ps.whyLabel}</p>
            <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">
              {p.why}
            </p>
          </div>
        ) : null}

        <div className="mt-auto pt-8">
          <div className="border-t border-line pt-6 lg:pt-7">{actions}</div>
        </div>
      </div>
      <div data-motion="reveal" className="min-w-0 lg:col-span-7">
        {diagram}
      </div>
    </article>
  );
}
