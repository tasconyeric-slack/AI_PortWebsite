import type { ReactNode } from "react";
import {
  illustrationLabel,
  paymentLedger,
  renewal,
  sourceFields,
  type ProjectLocale,
} from "@/content/project-cases";

const money = (cents: number) =>
  "$" +
  (cents / 100).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
function Exhibit({
  id,
  title,
  locale,
  children,
}: {
  id: string;
  title: string;
  locale: ProjectLocale;
  children: ReactNode;
}) {
  return (
    <figure
      aria-labelledby={`exhibit-${id}`}
      className="my-7 rounded-xl border-2 border-ink bg-paper p-4 md:p-6"
    >
      <figcaption id={`exhibit-${id}`}>
        <h3 className="text-lg font-semibold">
          {id} / {title}
        </h3>
        <p className="mt-2 border-l-4 border-butter pl-3 text-sm font-semibold leading-6">
          {illustrationLabel[locale]}
        </p>
      </figcaption>
      <div className="mt-5 space-y-4 text-sm leading-7">{children}</div>
    </figure>
  );
}
export function EvidenceReconciliation({ locale }: { locale: ProjectLocale }) {
  const zh = locale === "zh";
  const cards = zh
    ? [
        [
          "文件 A",
          "续约授权 · 2026 年 5 月 5 日",
          "批准的年度软件订阅上限：$72,000。计划续约期自 2026 年 7 月 1 日开始。",
        ],
        [
          "文件 B",
          "变更与签署记录 · 2026 年 7 月 8 日",
          "修订后的年度承诺：$89,000。新增服务于 2026 年 7 月 3 日启动；修订协议于 7 月 6 日签署。此虚构材料包未包含更新后的预算批准。",
        ],
        [
          "文件 C",
          "审批规定 · 2026 年 1 月 1 日生效",
          "支出增加超过 10% 时，须在实施前取得额外授权。新增服务不得在相关修订协议签署前启动。",
        ],
      ]
    : [
        [
          "Document A",
          "Renewal authorization · 05 May 2026",
          "Approved annual software subscription ceiling: $72,000. Planned renewal window begins 01 July 2026.",
        ],
        [
          "Document B",
          "Change and signature record · 08 July 2026",
          "Revised annual commitment: $89,000. Additional service began 03 July 2026; amendment signed 06 July 2026. No updated budget sign-off is included in this fictional packet.",
        ],
        [
          "Document C",
          "Approval policy · effective 01 January 2026",
          "Spending increases greater than 10% require additional authorization before implementation. Additional services must not begin before the relevant amendment is signed.",
        ],
      ];
  const delta = renewal.revisedCents - renewal.approvedCents;
  const percent = ((delta / renewal.approvedCents) * 100).toFixed(2);
  return (
    <Exhibit
      id="A"
      title={zh ? "证据交叉核对" : "Evidence Reconciliation"}
      locale={locale}
    >
      <div className="grid gap-3 md:grid-cols-3">
        {cards.map(([id, title, body]) => (
          <div
            key={id}
            id={`document-${id.at(-1)}`}
            className="min-w-0 rounded-lg border border-line p-4"
          >
            <p className="font-mono text-xs text-accent">{id}</p>
            <h4 className="mt-2 font-semibold leading-6">{title}</h4>
            <p className="mt-2">{body}</p>
          </div>
        ))}
      </div>
      <p aria-hidden="true" className="text-center text-accent">
        ↓
      </p>
      <dl className="space-y-3">
        <div>
          <dt className="font-semibold">
            {zh ? "事实 · 文件 A + B" : "Fact · Documents A + B"}
          </dt>
          <dd>
            {zh
              ? "增加 $17,000，相对原批准上限增幅为"
              : "Increase of $17,000 relative to the original approved cap:"}{" "}
            <strong>{percent}%</strong>.
          </dd>
        </div>
        <div>
          <dt className="font-semibold">
            {zh ? "事实 · 文件 B" : "Fact · Document B"}
          </dt>
          <dd>
            {zh
              ? "7 月 3 日服务启动，早于 7 月 6 日修订协议签署。"
              : "03 Jul 2026 service start precedes the 06 Jul 2026 amendment signature."}
          </dd>
        </div>
        <div>
          <dt className="font-semibold">
            {zh ? "推论 · 文件 A + B + C" : "Inference · Documents A + B + C"}
          </dt>
          <dd>
            {zh
              ? "23.61% 超过 10% 门槛。规定已于 2026 年 1 月 1 日生效；授权与启动时间需要继续核实。"
              : "23.61% exceeds the 10% threshold. The policy was effective 01 Jan 2026; authorization and timing need further reconciliation."}
          </dd>
        </div>
        <div className="border-l-4 border-butter pl-3">
          <dt className="font-semibold">
            {zh ? "下一步证据 · 文件 B + C" : "Next evidence · Documents B + C"}
          </dt>
          <dd>
            {zh
              ? "请求更新后的授权，并确认是否存在独立例外记录。"
              : "Request updated authorization and confirm whether a separate exception record exists."}
          </dd>
        </div>
      </dl>
    </Exhibit>
  );
}
export function NumericalReliability({ locale }: { locale: ProjectLocale }) {
  const zh = locale === "zh";
  const departments: Record<string, string> = {
    Operations: "运营",
    Technology: "技术",
    Finance: "财务",
  };
  return (
    <Exhibit
      id="B"
      title={zh ? "数值可靠性" : "Numerical Reliability"}
      locale={locale}
    >
      <table className="w-full table-fixed border-collapse text-left text-xs leading-5 sm:text-sm">
        <caption className="mb-3 text-left text-muted">
          {zh
            ? "付款记录样例 · 美元"
            : "Fictional payment ledger · amounts in USD"}
        </caption>
        <colgroup>
          <col className="w-[14%]" />
          <col className="w-[26%]" />
          <col className="w-[15%]" />
          <col className="w-1/5" />
          <col className="w-1/4" />
        </colgroup>
        <thead>
          <tr>
            {(zh
              ? ["ID", "部门", "供应商", "发票", "金额"]
              : ["ID", "Dept.", "Vendor", "Invoice", "Amount"]
            ).map((h, i) => (
              <th
                scope="col"
                key={h}
                className={`border-b-2 border-ink py-2 font-semibold ${i === 4 ? "text-right" : ""}`}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {paymentLedger.map((row) => (
            <tr
              key={row.id}
              className={row.invoice === "INV-121" ? "bg-butter/20" : ""}
            >
              <th scope="row" className="border-b border-line py-2 font-normal">
                {row.id}
              </th>
              <td className="border-b border-line py-2 break-words">
                {zh ? departments[row.department] : row.department}
              </td>
              <td className="border-b border-line py-2">{row.vendor}</td>
              <td className="border-b border-line py-2 break-words">
                {row.invoice}
              </td>
              <td className="border-b border-line py-2 text-right tabular-nums">
                {money(row.amountCents).slice(1)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <dl className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-line p-3">
          <dt>
            {zh ? "全部六行 · 独立合计" : "All six rows · independent total"}
          </dt>
          <dd className="text-xl font-semibold tabular-nums">
            {money(paymentLedger.reduce((n, r) => n + r.amountCents, 0))}
          </dd>
        </div>
        <div className="rounded-lg border border-line p-3">
          <dt>
            {zh
              ? "运营 · P-01 + P-02 + P-04"
              : "Operations · P-01 + P-02 + P-04"}
          </dt>
          <dd className="text-xl font-semibold tabular-nums">
            {money(
              paymentLedger
                .filter((r) => r.department === "Operations")
                .reduce((n, r) => n + r.amountCents, 0),
            )}
          </dd>
        </div>
      </dl>
      <p>
        <strong>
          {zh
            ? "标记待核对的重复发票。"
            : "Duplicate-invoice flag, not proven double payment."}
        </strong>{" "}
        {zh
          ? "INV-121 出现在 P-01 和 P-04，每行 $1,250.00。需请求付款确认、贷项通知及发票明细。"
          : "INV-121 appears in P-01 and P-04 at $1,250.00 each. Request payment confirmations, credit notes, and invoice detail. If a tool cannot compute or track source rows, it must disclose that limitation."}
      </p>
      <p className="border-l-4 border-butter pl-3 font-semibold">
        {zh
          ? "复算时保留分组条件和对应行号。"
          : "Retain grouping criteria and row identifiers for recomputation."}
      </p>
    </Exhibit>
  );
}
export function SourceTraceability({ locale }: { locale: ProjectLocale }) {
  const zh = locale === "zh";
  const stages = zh
    ? [
        ["生成", "答案保留来源记录。"],
        [
          "导出 · 假设性缺口",
          "构造的场景：导出报告包含论点，但原始来源引用丢失。",
        ],
        ["核验", "检查导出论点是否仍保留来源编号、日期及可回溯引用。"],
      ]
    : [
        ["Generate", "Answer carries the source record."],
        [
          "Export · hypothetical gap",
          "Constructed scenario: the exported report retains the claim but loses its original source reference.",
        ],
        [
          "Verify",
          "Check the exported claim still carries its source identifier, date, and retrievable reference.",
        ],
      ];
  return (
    <Exhibit
      id="C"
      title={zh ? "来源可追溯性" : "Source Traceability"}
      locale={locale}
    >
      <p className="rounded-lg border border-line p-3">
        {zh
          ? "来源样例 · S-01 · Synthetic Market Notice（合成市场公告）· 发布于 2026 年 6 月 12 日 · §3"
          : "Fictional source record: S-01 · Synthetic Market Notice · Published 12 June 2026 · §3"}
      </p>
      <ol className="grid gap-3 md:grid-cols-3">
        {stages.map(([title, body], i) => (
          <li
            key={title}
            className={`min-w-0 rounded-lg border p-4 ${i === 1 ? "border-ink border-dashed bg-butter/20" : "border-line"}`}
          >
            <h4 className="font-semibold">
              0{i + 1} → {title}
            </h4>
            <p className="mt-2">{body}</p>
          </li>
        ))}
      </ol>
      <h4 className="font-semibold">
        {zh ? "每条论点必需的元数据" : "Required claim metadata"}
      </h4>
      <ul className="flex flex-wrap gap-2">
        {sourceFields.map((field) => (
          <li
            key={field}
            className="max-w-full rounded border border-line px-2 font-mono text-xs break-all"
          >
            {field}
          </li>
        ))}
      </ul>
      <p className="border-l-4 border-butter pl-3 font-semibold">
        {zh ? "必须检查交付完整性" : "Delivery integrity check required"}
      </p>
    </Exhibit>
  );
}
export function DeploymentDecisionFlow({ locale }: { locale: ProjectLocale }) {
  const zh = locale === "zh";
  const steps = zh
    ? [
        "高价值且可重复的任务",
        "最低可靠性要求",
        "端到端验证",
        "定位原因并修复",
        "最小范围试点",
        "衡量实际净收益",
        "扩围、调整或停止",
      ]
    : [
        "Valuable repeatable task",
        "Minimum reliability",
        "End-to-end test",
        "Root-cause fix",
        "Limited pilot",
        "Measure actual net benefit",
        "Scale, revise, or stop",
      ];
  return (
    <figure className="mt-7 rounded-xl border-2 border-ink p-4 md:p-6">
      <figcaption className="font-semibold">
        {zh ? "部署决策流程" : "Deployment decision process"}
      </figcaption>
      <ol className="mt-4 grid gap-3 sm:grid-cols-2">
        {steps.map((step, i) => (
          <li
            key={step}
            className="flex items-baseline gap-3 rounded-lg border border-line p-3 text-sm leading-6"
          >
            <span className="font-mono text-accent">0{i + 1} →</span>
            {step}
          </li>
        ))}
      </ol>
    </figure>
  );
}
