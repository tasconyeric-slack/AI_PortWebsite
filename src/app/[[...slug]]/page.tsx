import { ProductArticle } from "@/components/ProductArticle";
import type { CSSProperties } from "react";
import type { Props } from "./layout";
import { getContent, paths, pub, tr } from "@/content/site";
import { homePath, type Locale } from "@/content/i18n";
import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { Container, SectionHeader, externalProps } from "@/components/shared";
import { MotionObserver } from "@/components/MotionObserver";
import { Price, Quiz } from "@/components/Labs";
import { Contact } from "@/components/Contact";
import { Story } from "@/components/Story";
import { Shot } from "@/components/Shot";
import { notFound } from "next/navigation";
async function route({ params }: Props) {
  const { slug = [] } = await params,
    l: Locale = slug[0] === "en" ? "en" : "zh";
  const path =
    slug.length > (l === "en" ? 1 : 0)
      ? "/" + slug.slice(l === "en" ? 1 : 0).join("/")
      : "";
  const id = paths.indexOf(path);
  if (path && id < 0) notFound();
  return { l, id, path, ...getContent(l) };
}
export async function generateMetadata(props: Props) {
  const { id, names, questions, hero } = await route(props);
  return {
    title: (names[id] || hero.positioning) + " · " + "liyz.",
    description: questions[id] || hero.summary,
    robots: { index: false, follow: false },
  };
}
export default async function Page(props: Props) {
  const { l, id, path, names, questions, prefix, labels } = await route(props);
  const t = tr(l),
    link = (i: number, hash = "") => prefix + paths[i] + hash;
  const read = (i: number) => (
    <a className="link" href={link(i)}>
      {t("查看案例", "Read case")} →
    </a>
  );
  const beauty = "https://beautytest.byliyz.com/";
  const sample = beauty + "report/sample";
  const temu = `https://fin.byliyz.com/${l}/research/temu/`;
  const next = (id + 1) % paths.length;
  const go = (i: number) => i === 0 ? (
    <a className="btn btn-primary" {...externalProps(beauty)} href={beauty}>
      {t("体验 BeautyAI", "Try BeautyAI")} ↗
    </a>
  ) : (
    <a className="btn btn-primary" {...externalProps(pub)} href={pub}>
      {t("体验 Public Markets", "Try Public Markets")} ↗
    </a>
  );
  const head = (i: number, lead: string, accent: string) => (
    <SectionHeader
      id={"title" + i}
      label={labels[i]}
      index={"0" + (i + 1)}
      heading={{ lead, accent }}
    />
  );
  return (
    <>
      <SiteHeader locale={l} path={path} />
      <main id={path ? "top" : undefined}>
        {id < 0 ? (
          <>
            <Hero locale={l} />
            <Container>
              <section id="work">
                {head(0, t("精选", "selected"), t("作品。", "work."))}
                <div className="mt-10 grid gap-12 md:mt-14">
                  {[0, 1].map((i) => (
                    <ProductArticle
                      key={i}
                      p={{
                        slug: i ? "public-markets" : "beautyai",
                        title: names[i],
                        kind: i
                          ? t("公开市场研究工作台", "Market research workspace")
                          : t("多模态 AI 应用", "Multimodal AI application"),
                        summary: i
                          ? t(
                              "集中查看市场动态、专题图表和公司披露。研究者可以追溯数据来源，提交新证据，查看哪些假设值得重新评估。",
                              "Browse market updates, charts and filings in one place. Trace sources, submit evidence and see which assumptions warrant review.",
                            )
                          : t(
                              "上传一张正脸照，获取个性化形象报告和发型预览。每条建议都附有照片中的观察依据、操作步骤和效果检查方法。",
                              "Upload a portrait for a personal style report and hairstyle previews. Recommendations include visual observations, practical steps and a way to check the result.",
                            ),
                        why: i
                          ? t(
                              "AI 标出新证据与原有观点的关联，研究者核对原文并决定是否修改。",
                              "AI highlights possible links to a thesis. The researcher checks the source and decides whether to revise.",
                            )
                          : t(
                              "先返回初步观察，再生成完整报告。用户偏好参与建议筛选，发型预览分别检查五官保留、款式和自然度。",
                              "Show initial observations while the full report is prepared. Filter for user preferences and check identity, style and naturalness separately.",
                            ),
                      }}
                      ps={{
                        flagshipLabel: t("独立产品", "Independent product"),
                        problemLabel: t("产品介绍", "Overview"),
                        whyLabel: t("设计考量", "Design choices"),
                      }}
                      actions={
                        <div className="actions text-sm">
                          {read(i)}
                          <a
                            className="link"
                            href={link(i, i ? "#citation" : "#hair")}
                          >
                            {i
                              ? t("核对数据引用", "Check a citation")
                              : t("对照发型预览", "Compare hairstyles")}{" "}
                            →
                          </a>
                          {go(i)}
                        </div>
                      }
                      diagram={
                        i ? (
                          <Shot n="01" l={l} />
                        ) : (
                          <Shot n="hair" l={l} compact />
                        )
                      }
                    />
                  ))}
                </div>{" "}
              </section>
              <section id="evaluation">
                {head(
                  1,
                  t("AI 应用", "AI application"),
                  t("评测。", "evaluation."),
                )}
                <div className="feature">
                  <div>
                    <h3 className="type-h4">
                      {t(
                        "企业工作流中的大语言模型",
                        "LLMs in enterprise workflows",
                      )}
                    </h3>
                    <p>
                      {t(
                        "围绕文档理解、跨表核对和数值计算设计测试任务。用独立参考答案逐项检查结果，区分信息遗漏、计算错误和缺乏依据的结论。",
                        "I design tests for document understanding, record reconciliation and calculation. Independent answer keys separate omissions, arithmetic errors and unsupported conclusions.",
                      )}
                    </p>
                    <div className="consideration">
                      <b>{t("评分示例", "Scoring example")}</b>
                      {t(
                        "明细齐全的报销单也可能算错总额。切换三份回答，比较完整性和准确性两项评分。",
                        "A complete expense claim can still carry the wrong total. Compare three answers across two scoring criteria.",
                      )}
                    </div>
                    {read(2)}
                  </div>
                  <Quiz l={l} />
                </div>
              </section>
              <section id="research">
                {head(2, t("商业", "business"), t("研究。", "research."))}
                <div className="feature">
                  <div>
                    <h3 className="type-h4">
                      {t(
                        "企业 AI 商业化 · 从试点到续约",
                        "Enterprise AI · From pilot to renewal",
                      )}
                    </h3>
                    <p>
                      {t(
                        "企业试用 AI 产品后，在什么条件下愿意续约？这项研究比较客户相对现有工具节省的时间与供应商的交付成本，测算双方可以接受的价格区间。",
                        "When will a customer renew an AI product? I compare time saved over existing tools with the supplier’s cost of delivery to estimate a viable price range.",
                      )}
                    </p>
                    <div className="consideration">
                      <b>{t("情景测算", "Scenario analysis")}</b>
                      {t(
                        "当替代工具把每件任务的额外节时从 30 分钟压缩到 15 分钟，原有的 4.6 万元议价空间变成 1.4 万元缺口。",
                        "Halving the incremental time saving from 30 to 15 minutes turns ¥46,000 of negotiating room into a ¥14,000 gap.",
                      )}
                    </div>
                    {read(3)}
                  </div>
                  <Price l={l} />
                </div>
                <div className="feature">
                  <div>
                    <span className="type-label">{t("跨境电商 · 2024 年 3 月", "Cross-border commerce · March 2024")}</span>
                    <h3 className="type-h4 mt-4">{t("Temu：极致低价背后的商业逻辑", "Temu: The Economics of Ultra-Low Prices")}</h3>
                    <p>{t("对比 Temu、SHEIN 和 Amazon 的同类商品价格，拆解全托管模式下每笔订单的毛利、履约成本与获客成本。", "I compared similar products on Temu, SHEIN and Amazon, then broke down gross profit, fulfillment and acquisition costs per order.")}</p>
                    <a className="link" href={temu} {...externalProps(temu)}>{t("阅读 Temu 研究", "Read the Temu study")} ↗</a>
                  </div>
                  <div className="consideration">
                    <b>{t("提高客单价，能让一单扭亏吗？", "Can a larger basket make an order profitable?")}</b>
                    {t("在这组测算中，客单价提高带来的新增毛利只能填补约三分之二的单均亏损。剩下的缺口，取决于合单发货能省下多少运费。", "In this model, gross profit from a larger basket covers about two thirds of the loss per order. Closing the gap depends on shipping savings from combining items.")}
                  </div>
                </div>
              </section>
            </Container>
          </>
        ) : (
          <article className="story">
            <a
              className="link"
              href={
                homePath(l) +
                "#" +
                ["work", "work", "evaluation", "research"][id]
              }
            >
              ← {labels[id < 2 ? 0 : id === 2 ? 1 : 2]}
            </a>
            <header className="pb-10">
              <p
                className="type-label hero-in"
                style={{ "--i": 0 } as CSSProperties}
              >
                {t("作品案例研究", "Portfolio case study")}
              </p>
              <h1
                className="type-case-title hero-in mt-5 max-w-3xl"
                style={{ "--i": 1 } as CSSProperties}
              >
                {names[id]}
              </h1>
              <p
                className="hero-in mt-5 text-sm text-muted"
                style={{ "--i": 2 } as CSSProperties}
              >
                {
                  [
                    t("多模态 AI 应用", "Multimodal AI application"),
                    t("公开市场研究工作台", "Market research workspace"),
                    t("大语言模型与企业工作流", "LLMs in enterprise workflows"),
                    t("企业 AI 商业化研究", "Enterprise AI commercialization"),
                  ][id]
                }
              </p>
              <p
                className="hero-in mt-6 text-xl font-semibold leading-relaxed"
                style={{ "--i": 3 } as CSSProperties}
              >
                {questions[id]}
              </p>
              <div className="consideration mt-6">
                <b>{[t("发型对照实验", "Hairstyle comparison"), t("引用核验实验", "Citation test"), t("评分示例", "Scoring example"), t("续约情景测算", "Renewal scenario")][id]}</b>
                {[
                  t("用同一张合成人像、两组固定随机种子对比 v0.6 和 v0.7。新版增加长度、分缝和刘海约束，逐项检查发型是否到位、五官是否保留。", "I compared v0.6 and v0.7 on one synthetic portrait with two fixed seeds. The revision specifies length, part and fringe. Compare style accuracy and identity separately."),
                  t("在独立实验中，我把首项 PPI 引用换成核心 CPI。0.9% 能在原文找到，但对应的 PPI 是 3.5%。核对指标才能发现这处错引。", "In a separate test I swapped the first PPI citation for core CPI. The source contains 0.9%, but PPI was 3.5%. Checking the metric exposes the error."),
                  t("我把交付完整性和计算准确性分开评分。三份模拟回答中，有一份列齐了 320 元和 180 元，却把合计写成了 510 元。", "I scored completeness and accuracy separately across three sample answers. One lists both ¥320 and ¥180 but reports a total of ¥510."),
                  t("按每年 1,200 件合格交付测算，每件净节时从 30 分钟降到 15 分钟，双方就从有 4.6 万元议价空间变为相差 1.4 万元。", "At 1,200 accepted briefs a year, cutting net savings from 30 to 15 minutes per brief turns ¥46,000 of negotiating room into a ¥14,000 shortfall."),
                ][id]}
              </div>
              {id < 2 && <div className="actions">
                {go(id)}
                {id === 0 && <a className="link" href={sample} {...externalProps(sample)}>{t("免上传查看示例报告", "View sample without uploading")} ↗</a>}
              </div>}
            </header>
            <Story l={l} id={id} />
            <div className="actions">
              <a className="link" href={link(next)}>
                {t("下一篇", "Next")} · {names[next]} →
              </a>
              <a className="link" href={homePath(l)}>
                {t("返回首页", "Back to home")} ↑
              </a>
            </div>
          </article>
        )}
      </main>
      {id < 0 && <Contact locale={l} />}
      <MotionObserver />
    </>
  );
}
