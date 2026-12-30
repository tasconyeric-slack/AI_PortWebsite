"use client";
import { useState } from "react";
import { tr } from "@/content/site";
import type { Locale } from "@/content/i18n";
type Props = { l: Locale; full?: boolean };
export function Quiz({ l, full }: Props) {
  const t = tr(l),
    [i, set] = useState(0);
  return (
    <div className="lab">
      <b>{t("汇总两笔费用", "Sample task · Expense summary")}</b>
      <p>
        {t(
          "列出设计费 320 元和打样费 180 元，并给出合计。",
          "List the design fee of ¥320 and sample fee of ¥180, then give the total.",
        )}
      </p>
      <div className="options">
        {[
          t("明细齐，合计错", "Wrong total"),
          t("只给合计", "Total only"),
          t("参考答案", "Reference"),
          ...(full ? [t("明细被改写", "Changed items")] : []),
        ].map((x, k) => (
          <button key={x} onClick={() => set(k)} aria-pressed={i === k}>
            {x}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <strong className="block my-5 text-xl">
          {i === 3
            ? t("设计 ¥300 + 打样 ¥200 = ", "Design ¥300 + Sample ¥200 = ")
            : i !== 1
              ? t("设计 ¥320 + 打样 ¥180 = ", "Design ¥320 + Sample ¥180 = ")
              : ""}
          ¥{i === 0 ? 510 : 500}
        </strong>
        {[
          t("交付完整", "Complete"),
          t("合计正确", "Correct total"),
          ...(full ? [t("明细与原单一致", "Items match source")] : []),
        ].map((x, k) => (
          <div
            key={x}
            className="flex justify-between border-t border-line py-2"
          >
            {x}
            <b
              className={
                (k === 2 ? i === 3 || i === 1 : i === 1 - k)
                  ? "bad"
                  : "text-accent"
              }
            >
              {k === 2 && i === 1
                ? t("无明细", "Missing")
                : (k === 2 ? i === 3 : i === 1 - k)
                  ? t("未通过", "Fail")
                  : t("通过", "Pass")}
            </b>
          </div>
        ))}
      </div>
    </div>
  );
}
export function Price({ l, full }: Props) {
  const t = tr(l),
    [sel, set] = useState(2);
  const names = [
    t("首年基准", "First year"),
    t("首年放量", "Higher volume"),
    t("正常续约", "Renewal"),
    t("平台追赶", "Platform catch-up"),
    t("长尾异常", "More exceptions"),
  ];
  const rows = names.map((name, i) => {
    const n = i === 1 ? 2400 : 1200,
      m = i === 3 ? 15 : 30,
      c = i === 4 ? 52 : 22;
    const u = ((n * m) / 60) * 400 * 0.5 - (i < 2 ? 30000 : 10000),
      d = Math.round(((i < 2 ? 40000 : 12000) + n * c) / 0.6);
    return { name, u, d, n, m, c };
  });
  const { u, d, n, m, c } = rows[sel];
  const money = (v: number) =>
    l === "zh"
      ? Number((v / 10000).toFixed(2)) + " 万元"
      : (v < 0 ? "-¥" : "¥") + Math.abs(v).toLocaleString("en-US");
  return (
    <div className="lab">
      <b>{t("年度假设 · 人民币", "Illustrative annual figures · CNY")}</b>
      <div className="options">
        {rows.map(
          ({ name }, i) =>
            (full || i === 2 || i === 3) && (
              <button
                key={name}
                aria-pressed={i === sel}
                onClick={() => set(i)}
              >
                {name}
              </button>
            ),
        )}
      </div>
      <div aria-live="polite">
        <div className="grid grid-cols-2 gap-2 py-5">
          {[
            t("客户可付上限", "Buyer ceiling"),
            t("供应商报价下限", "Supplier floor"),
          ].map((x, i) => (
            <div key={x} className="text-sm">
              {x}
              <strong className="type-h4 block mt-2">{money(i ? d : u)}</strong>
            </div>
          ))}
        </div>
        <b className={u < d ? "bad" : "text-accent"}>
          {t("可谈空间 ", "Room to negotiate ")}
          {u > d ? "+" : ""}
          {money(u - d)}
        </b>
        {full && (
          <p>
            {t(
              "每年 " +
                n +
                " 件，每件净省 " +
                m +
                " 分钟，变动成本 " +
                c +
                " 元。",
              n +
                " tasks a year, " +
                m +
                " minutes saved and ¥" +
                c +
                " variable cost per task.",
            )}
          </p>
        )}
      </div>
      {full && (
        <div className="mt-6">
          {rows.map(({ name, u, d }, i) => (
            <button
              className="chart"
              key={name}
              onClick={() => set(i)}
              aria-pressed={sel === i}
            >
              <span>{name}</span>
              <span className="track">
                <i
                  style={{
                    left: Math.min(u, d) / 2200 + "%",
                    width: Math.abs(u - d) / 2200 + "%",
                    background: u < d ? "#a34634" : "#295d78",
                  }}
                />
              </span>
              <span>
                {u > d ? "+" : u < d ? "-" : ""}¥{Math.abs(u - d).toLocaleString("en-US")}
              </span>
            </button>
          ))}
          <small>
            {t(
              "横轴从 0 到 22 万元。蓝线表示可成交区间，红线表示缺口。",
              "Scale ¥0–220,000. Blue shows overlap, red a gap.",
            )}
          </small>
        </div>
      )}
    </div>
  );
}
