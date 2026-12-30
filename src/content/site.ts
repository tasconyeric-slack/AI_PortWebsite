import type { Locale } from "./i18n";
export type Link = { label: string; href: string };
export type Heading = { lead: string; accent: string };
export const profile = {
  name: "liyz",
  fallbackMark: "liyz",
  email: "liyzcareer@outlook.com",
  linkedin: "https://www.linkedin.com/in/yuze-li-a31b99223/",
};
export const paths = [
  "/projects/beautyai",
  "/projects/public-markets",
  "/projects/ai-evaluation",
  "/research/renewal",
];
export const pub = "https://pub.byliyz.com/";
export const tr = (l: Locale) => (cn: string, en: string) =>
  l === "zh" ? cn : en;
export function getContent(l: Locale) {
  const t = tr(l),
    prefix = l === "zh" ? "" : "/en";
  const names = [
    "BeautyAI",
    "Public Markets",
    t("企业 AI 评测", "Enterprise AI evaluation"),
    t("从试点到续约", "From pilot to renewal"),
  ];
  const questions = [
    t(
      "一张照片，怎样变成明天就能试的形象建议？",
      "How can one photo give you a look to try tomorrow?",
    ),
    t(
      "什么样的新信息，值得重新审视原来的判断？",
      "What evidence warrants a second look?",
    ),
    t(
      "一份看似完整的交付，怎样才算合格？",
      "When is a complete-looking answer ready to use?",
    ),
    t(
      "客户愿意试用，为什么到续约时却谈不拢价格？",
      "Why does a promising pilot stall at renewal?",
    ),
  ];
  const notes = [
    t("多模态形象分析与发型预览", "Personal styling and hairstyle previews"),
    t("用新证据检验原有观点", "Review a thesis against new evidence"),
    t("文档理解、数据核对与计算准确性", "Document and numerical reliability"),
    t("企业 AI 的定价与单位经济", "Enterprise AI pricing and unit economics"),
  ];
  const items = notes.map((note, i) => ({
    note,
    name: names[i],
    href: prefix + paths[i],
    kind: i < 2 ? "live" : "case",
  }));
  const labels = [
    t("作品", "Work"),
    t("评测", "Evaluation"),
    t("商业研究", "Research"),
    t("关于我", "About"),
  ];
  return {
    names,
    questions,
    prefix,
    labels,
    nav: labels.map((label, i) => ({
      label,
      href: "#" + ["work", "evaluation", "research", "contact"][i],
    })),
    headerCta: {
      label: t("联系我", "Get in touch"),
      href: "#contact",
    },
    ui: {
      primaryNav: t("主导航", "Navigation"),
      languageNav: t("语言", "Language"),
      switchTo: t("English", "中文"),
      mobileNav: t("导航", "Menu"),
      openMenu: t("展开", "Open"),
      closeMenu: t("关闭", "Close"),
      readOnSite: t("查看案例", "Read case"),
      newTab: t("新窗口打开", "New tab"),
    },
    hero: {
      positioning: t("李禹泽 · AI 产品 / 模型评测 / 商业化策略", "Yuze Li · AI Products / Evaluation / Commercial Strategy"),
      heading:
        l === "zh"
          ? { lead: "研究。构建。", accent: "决策。" }
          : { lead: "research. build.", accent: "decide." },
      summary: t(
        "我有金融、互联网产品与商业分析背景，关注用户为什么选择一款产品，以及企业如何让用户持续付费。\n\n我也独立开发 AI 应用，研究如何评估模型在实际工作中的表现。",
        "My background spans finance, internet products and business analysis. I study how people choose products and how companies turn demand into recurring revenue.\n\nI also build AI applications and evaluate how models perform on real tasks.",
      ),
      primaryCta: { href: "#work", label: t("查看作品", "Explore my work") },
      secondaryCta: { href: "#evaluation", label: t("试做一次评测", "Try the scoring demo") },
      systems: {
        label: t("精选作品", "Selected work"),
        count: (a: number, b: number) =>
          t(
            a + " 个产品 · " + b + " 项研究",
            a + " products · " + b + " studies",
          ),
        items,
        liveLabel: t("产品", "Product"),
        caseLabel: t("研究", "Study"),
      },
    },
  };
}
export type SiteContent = ReturnType<typeof getContent>;
export type SystemEntry = SiteContent["hero"]["systems"]["items"][number];
