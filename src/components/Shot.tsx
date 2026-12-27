import Image from "next/image";
import { tr } from "@/content/site";
import type { Locale } from "@/content/i18n";
export function Shot({
  n,
  l,
  compact = false,
}: {
  n: string;
  l: Locale;
  compact?: boolean;
}) {
  const t = tr(l),
    hair = n === "hair",
    market = !hair && n !== "entry";
  const alt: Record<string, string> = {
    hair: t(
      "合成成人发型实验 · 每行依次为原图、短发两版、侧分两版",
      "Synthetic adult · Original, two bob previews and two side parts per row",
    ),
    entry: t(
      "BeautyAI 单图上传入口 · 线上截图",
      "BeautyAI · Single-photo upload screen",
    ),
    "01": t(
      "研究精选 · 两地房价峰值对齐",
      "Research · Housing cycles aligned at peak",
    ),
    "02": t(
      "今日速览 · 2026 年 10 月与 11 月的月均指标",
      "Today · October and November 2026 monthly averages",
    ),
    "03": t(
      "投资观点 · 提交证据与人工复核",
      "Thesis · Evidence and human review",
    ),
  };
  const src = "/" + n + (market ? "-1440.png" : hair ? ".jpg" : ".png");
  return (
    <figure>
      <div className={compact ? "crop" : hair ? "scrollpic" : ""}>
        <picture>
          {market && (
            <source media="(max-width:600px)" srcSet={"/" + n + "-390.png"} />
          )}
          <Image
            src={src}
            alt={alt[n]}
            width={hair ? 1500 : 1440}
            height={hair ? 880 : 960}
            unoptimized
          />
        </picture>
      </div>
      <figcaption>
        {compact
          ? t(
              "合成成人 · 原图与两版短发预览",
              "Synthetic adult · Original and two bob previews",
            )
          : alt[n]}
        {market && t(" · 历史截图", " · Archived view")}
        {!compact && (
          <>
            {market && (
              <a
                className="link min-[601px]:hidden"
                href={"/" + n + "-390.png"}
                target="_blank"
                rel="noopener"
              >
                {t("放大", "Enlarge")} ↗
              </a>
            )}
            <a
              className={market ? "link max-[600px]:hidden" : "link"}
              href={src}
              {...{ target: "_blank", rel: "noopener" }}
            >
              {t("放大", "Enlarge")} ↗
            </a>
          </>
        )}
      </figcaption>
    </figure>
  );
}
