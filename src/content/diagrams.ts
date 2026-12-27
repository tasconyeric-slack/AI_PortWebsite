import { tr } from "./site";
import type { Locale } from "./i18n";
export function diagrams(l: Locale) {
  const t = tr(l);
  const step = (title: string, detail: string) => ({ title, detail });
  const evidence: Record<string, string> = {
    D1: t(
      "核对客户订单或资本开支指引。模型来源限制本身没有说明需求下降。",
      "Check orders or customer spending guidance. Model origin restrictions alone do not show a drop in demand.",
    ),
    D2: t(
      "核对许可范围、可售芯片或销售披露。这段材料没有给出其中任何一项变化。",
      "Check licenses, permitted chips or disclosed sales. This passage changes none of them.",
    ),
    D3: t(
      "限制可能影响用户能选择哪些模型。可补充竞争背景，影响方向仍需验证。",
      "Restrictions could change model availability. Keep this as context until the competitive effect is clear.",
    ),
  };
  return {
    thesis: {
      caption: t(
        "观点复核 · 用同一段披露检验三个问题",
        "Thesis review · Filing replay",
      ),
      assumptions: [
        { id: "D1", label: t("客户需求", "Demand") },
        { id: "D2", label: t("芯片销售", "Chip sales") },
        { id: "D3", label: t("竞争环境", "Competition") },
      ],
      routedTo: "D2",
      steps: [
        step(
          t("选择要检验的假设", "Choose an assumption"),
          t(
            "同一段披露，对三条假设的意义不同。",
            "One passage has different implications for each assumption.",
          ),
        ),
        step(
          t("核对证据", "Inspect the evidence"),
          t(
            "披露中提到的限制涉及开源 AI 模型。",
            "Open models of Chinese origin may face restrictions.",
          ),
        ),
        step(
          t("由研究者决定", "Researcher decision"),
          t(
            "根据这段原文，你会如何处理所选假设？",
            "What would you do with this assumption given the passage?",
          ),
        ),
      ],
      touchedLabel: t("核对中", "In review"),
      untouchedLabel: t("不变", "Unchanged"),
      decisions: [
        t("维持", "Keep"),
        t("修改", "Revise"),
        t("继续观察", "Monitor"),
      ],
      routingNote: (key: string) => evidence[key],
      footnote: t("模拟选择", "Your selection"),
    },
    macro: {
      caption: t(
        "研究方法 · 房价与企业信用",
        "Research method · Housing and corporate credit",
      ),
      steps: [
        step(
          t("先写下两种解释", "State competing explanations"),
          t(
            "房价下跌时，企业信用可能同步收缩，也可能继续扩张。",
            "As housing prices fall, corporate credit could contract or continue expanding.",
          ),
        ),
        step(
          t("让每个判断都能追溯", "Trace each claim"),
          t(
            "从图上的结论回到对应的序列，确认统计范围和时间。",
            "Trace the chart back to its series, scope and date.",
          ),
        ),
        step(
          t("逐项核对结论", "Check the inference"),
          t(
            "选择下方一项，查看它能回答的问题。",
            "Select a check to see what it establishes.",
          ),
        ),
      ],
      statedFirst: t("信用收缩或扩张", "Contraction or growth"),
      provenance: [
        t("论断", "Claim"),
        t("指标", "Series"),
        t("来源", "Source"),
        t("截止日期", "Cutoff"),
      ],
      scale: [
        t("对齐峰值", "Peak"),
        t("切换指标", "Series"),
        t("限定结论", "Scope"),
      ],
      notes: [
        t(
          "中国与日本各自以房价峰值为起点。横轴读作距峰值几个季度，两地对应的日历年份不同。",
          "Read the axis as quarters since each local peak. The two cycles refer to different calendar years.",
        ),
        t(
          "改看企业名义信用余额，并与本地房价峰值季度比较。实际房价和名义信用的涨跌幅不能直接相减。",
          "Compare nominal corporate credit with its level at the local housing peak. Subtracting a real price change from a nominal credit change would mix measures.",
        ),
        t(
          "样本内企业信用总量仍在增加，无法支持企业整体信用收缩的判断。总量也不能说明每家企业都在扩张。",
          "Aggregate credit still grew in the sample. That rules against an aggregate contraction but leaves individual firms unresolved.",
        ),
      ],
    },
    evaluation: {
      caption: t("评估方法", "Evaluation method"),
      illustrative: t("任务示例", "Illustrative tasks"),
      steps: [
        step(
          t("选任务", "Choose representative tasks"),
          t(
            "把工作拆到能独立验收的一步。",
            "Define a unit of work a reviewer can check.",
          ),
        ),
        step(
          t("固定输入和判分规则", "Control the test"),
          t(
            "同一份原始材料，独立保存参考答案。提前约定必填项、计算口径和材料无法支持的结论。",
            "Use the same source, hold the answer key separately and define required fields, calculations and unsupported claims in advance.",
          ),
        ),
        step(t("区分两种失败", "Distinguish failure modes"), ""),
        step(
          t("按错误类型复测", "Retest by failure type"),
          t(
            "只改变一个条件，检查修复能否避免原错误，同时保留原先答对的结果。",
            "Change one condition and check both the failing case and earlier correct answers.",
          ),
        ),
      ],
      tasks: [
        t("制度条款提取", "Policy extraction"),
        t("长文档检索", "Fact retrieval"),
        t("跨记录核对", "Reconciliation"),
        t("表格计算", "Calculation"),
        t("限定材料写作", "Grounded drafting"),
        t("来源追溯", "Source tracing"),
      ],
      failures: [
        {
          label: t("无法完成", "Incomplete"),
          note: t(
            "缺少一张单据，明确告知无法计算。",
            "Flags a missing receipt and declines to total.",
          ),
        },
        {
          label: t("无依据断言", "Unsupported claim"),
          note: t(
            "缺少同一张单据，却直接给出金额。",
            "Reports an amount despite the missing receipt.",
          ),
        },
      ],
      responses: [
        t(
          "保留缺失项提示，补齐单据再算。另用单据齐全的样本检查系统会不会过度拒答。",
          "Keep the missing-item warning. Supply the receipt and test whether the system still declines a complete input.",
        ),
        t(
          "暂停交付，定位金额来自哪里。复测时故意抽掉一张单据，检查系统能否指出缺口并停止计算。",
          "Hold the output and trace the amount. Withhold a receipt on retest and check that the system flags the gap and stops.",
        ),
      ],
    },
  };
}
