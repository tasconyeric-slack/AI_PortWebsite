import {
  EvidenceReconciliation,
  NumericalReliability,
  SourceTraceability,
  DeploymentDecisionFlow,
} from "./EvaluationExhibits";
import { MacroDiagram, ThesisDiagram, EvaluationMethod } from "./WorkDiagrams";
import { tr } from "@/content/site";
import type { Locale } from "@/content/i18n";
import { Quiz, Price } from "./Labs";
import { Shot } from "./Shot";

export function Story({ l, id }: { l: Locale; id: number }) {
  const t = tr(l),
    shot = (n: string) => <Shot l={l} n={n} />;
  const block = (
    cn: string,
    en: string,
    body: string,
    translation: string,
    anchor?: string,
  ) => (
    <section id={anchor}>
      <h2>{t(cn, en)}</h2>
      <p>{t(body, translation)}</p>
    </section>
  );
  switch (id) {
    case 0:
      return (
        <>
          <p>
            {t(
              "BeautyAI 根据正脸照生成形象报告和发型预览。我在设计时把照片质检、视觉测量、建议生成和偏好筛选分开，让用户能回看每条建议的依据。",
              "BeautyAI creates a style report and hairstyle previews from one portrait. I separated photo checks, measurements, recommendations and preference filtering so users can inspect the reasoning behind each suggestion.",
            )}
          </p>
          {block(
            "先让一张照片给出反馈",
            "Give early feedback on one photo",
            "从一张正脸照开始。先检查清晰度、光线和角度，需要重拍就尽早说明。通过后先给初步观察，再生成完整分析。用户可以边看第一条线索，边等具体做法。",
            "Start with a frontal photo. Check focus, lighting and angle so the user can retake it early. Show first impressions while the full analysis and practical steps are still being prepared.",
          )}
          {shot("entry")}
          {block(
            "先试分缝，再决定剪多短",
            "Try the part before committing to a cut",
            "以历史合成样本 Person001 为例，建议改成七三侧分，吹起发根，发尾在下颌附近向内收。照片里，中分两侧贴脸，发根较平，下颌线清楚。改变分缝能先试出脸侧的弧度是否合意。",
            "For the archived synthetic example Person001, the suggestion was a 70/30 part, lifted roots and ends curved inward near the jaw. The center part lay flat against the cheeks, with little lift and a defined jawline. Moving the part lets the user try a softer outline first.",
          )}
          <aside>
            {t(
              "今天可以逆向吹发根，看两侧是否还贴脸。下次剪发，再和发型师确认发尾落点。一张正面照看不到后脑轮廓，也很难判断实际发量。",
              "Today, blow the roots against the grain and check whether the sides still cling to the cheeks. At the salon, confirm where the ends should fall. One frontal photo leaves the back of the head and hair density uncertain.",
            )}
          </aside>
          {block(
            "用户说“不染发”，建议要跟着变",
            "Respect a no-dye preference",
            "在建议排序前复核冲突。保留剪裁、分缝和吹整，筛掉需要染色的方案。只搜“染发”会误伤“不排斥染发”，也可能误读“以前染过，现在不想”。所以测试时要把这几种表达放在一起看。",
            "Before ranking, check for conflicts. Keep cuts, parts and styling, and filter out color treatments. A keyword can confuse “open to dye” with “used to dye, no longer want to.” Test both against an explicit refusal.",
          )}
          {block(
            "同一个人，两版发型预览",
            "One face, two versions",
            "独立实验使用同一张合成成人照片。两行分别固定随机种子 1234 和 1235。每行从左到右是原图、齐下颌短发旧版与新版、七三分旧版与新版。新版只针对长度、分缝和露额等目标补充指令。",
            "This separate experiment uses one synthetic adult. Rows hold the random seed fixed at 1234 and 1235 respectively. Each shows the original, v0.6 and v0.7 chin-length cuts, then v0.6 and v0.7 side parts. The revision adds targeted instructions for length, part and fringe.",
            "hair",
          )}
          {shot("hair")}
          <p>
            {t(
              "本人特征基本保留，五官没有明显移位。第一行短发更接近下颌，分缝也更偏了。第二行发尾仍到颈部，分缝仍接近中线。再看自然度，侧分的头顶有些发束过高、粘连。",
              "Features look stable. In row one, the bob moves closer to the jaw and the part shifts off center. In row two, the ends still reach the neck and the part is near center. Some strands at the crown look raised and clumped.",
            )}
          </p>
          <aside>
            {t(
              "这次对照暴露出两个需要分别改进的地方，发尾长度的控制和侧分位置的稳定性。",
              "The next iteration needs tighter control of hair length and more consistent placement of the part.",
            )}
          </aside>
        </>
      );
    case 1:
      return (
        <>
          <p>
            {t(
              "Public Markets 是一个公开市场研究工作台。它把每日信息筛选、专题数据核对和投资观点复核放在同一个界面中。下面展示三个使用场景。",
              "Public Markets brings daily monitoring, research data and thesis review into one workspace. Here are three ways to use it.",
            )}
          </p>
          {block(
            "今天先看什么？",
            "What deserves attention today?",
            "先扫指标卡，再沿新闻条目找发布时间和来源。截图里的美债收益率卡标注了 2026 年 11 月，读到的是当月均值。卡片把数据所属月份放在数值旁，方便读者区分统计期与新闻发布时间。",
            "Scan the indicators, then follow the time and source on each news item. The US Treasury yield card shows a November 2026 monthly average. The card places the observation period beside the value to distinguish it from the publication date.",
          )}
          {shot("02")}
          {block(
            "两条线要从同一个起点读",
            "Compare like stages of a cycle",
            "把中国和日本实际房价各自见顶的季度设为零点，再比较峰后同样多的季度。这样能回答“调整到这一阶段跌了多少”，却回答不了“企业是否普遍在还债”。",
            "Set each country’s real house price peak to quarter zero. Comparing China and Japan the same number of quarters later tells us how far prices fell at that stage. It cannot tell us whether companies broadly paid down debt.",
          )}
          {shot("01")}
          <p>
            {t(
              "下一步，打开部门信用，单独核对企业名义信用余额。样本期内，中国企业信用总量仍在增长。房价走弱和企业信用扩张可以同时发生，个别企业的情况还需另查。",
              "Next, check nominal corporate credit separately. In the sample, aggregate corporate credit in China continued to grow as house prices fell. Individual firms still need separate investigation.",
            )}
          </p>
          <MacroDiagram locale={l} />
          {block(
            "引用存在，还要对得上问题",
            "A citation has to support the claim",
            "以一项独立的历史引用实验为例，在 2026 年 7 月样本里，任务要求首个数字填写工业生产者出厂价格指数（PPI）同比。对照实验只替换这一处引用，让它指向扣除食品和能源的核心 CPI。",
            "In a separate citation experiment using a July 2026 snapshot, the first number must be year-over-year producer price inflation (PPI). The controlled error replaces its reference with core consumer inflation (CPI excluding food and energy).",
            "citation",
          )}
          <aside>
            {t(
              "错配答案写成“7 月 PPI 同比 0.9%”。0.9% 能在当月核心 CPI 中找到。按题目要求引用 PPI，答案应为 3.5%。",
              "The injected answer says “July PPI rose 0.9% year over year.” That figure exists under core CPI. The requested PPI series gives 3.5%.",
            )}
          </aside>
          <p>
            {t(
              "只查引用能否追溯，两个数字都找得到。附加检查要求首项既用指定的 7 月 PPI 同比引用生成数字，也在引用清单中声明它。这条规则专门核对首项数字与指标的对应关系。",
              "Both references resolve. The added rule requires the first number to be rendered from the July PPI year-over-year reference and that reference to be declared. The rule targets the first numeric field.",
            )}
          </p>
          {block(
            "AI 为什么撤回了一次提醒？",
            "Why did the AI withdraw an alert?",
            "在一次英伟达历史披露回放中，研究者关注的是一个具体问题：英伟达还能向中国客户销售哪些芯片？如果可销售的型号或许可条件变了，原来的判断就值得重看。",
            "In a replay of an NVIDIA filing, the researcher wanted to know which chips NVIDIA could sell to customers in China. A change in permitted models or licensing terms would warrant a review.",
          )}
          <ol>
            {[
              t(
                "初步关联 · 披露提到，来自中国的开源 AI 模型可能受到限制。AI 将这段话标记为可能影响芯片销售的消息。",
                "Initial match · A passage discussed possible restrictions on open AI models from China. The AI flagged it as relevant to chip sales.",
              ),
              t(
                "核对原文 · 这段话讨论的是哪些 AI 模型可能受限，没有提到英伟达能卖哪些芯片，也没有报告销售许可变化。",
                "Source check · The passage concerned restrictions on AI models. It reported no change to which chips NVIDIA could sell or the licenses required.",
              ),
              t(
                "撤回复核 · 系统保留了这条竞争环境信息，撤回了芯片销售提醒。研究者不用因为两个话题里都出现了“限制”，就重新审查整份判断。",
                "Withdrawal · The system kept the competitive context and withdrew the chip sales alert. The shared word “restrictions” was too weak a reason to reopen the analysis.",
              ),
            ].map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ol>
          {block(
            "把最后一步留给人",
            "Keep the decision with the researcher",
            "研究者提交新证据，AI 指出可能受影响的假设。研究者可以回看原文，决定维持、修改或继续观察。撤回一次误报，也能让下一次提醒更值得读。",
            "Researchers submit evidence. AI points to assumptions that may be affected. The researcher reads the source and decides whether to hold, revise or monitor. Withdrawing weak alerts protects attention for the next one.",
          )}
          <ThesisDiagram locale={l} />
          {shot("03")}
        </>
      );
    case 2:
      return (
        <>
          <p>
            {t(
              "评测一项企业任务时，我先问使用者拿到结果后要做什么。只用来找线索的草稿可以留下待核项，准备入账的费用明细则必须逐笔核对。两种用途需要不同的验收标准。",
              "I start with the next action. A draft for exploration can leave questions open. An expense report ready to post must match each receipt. Those uses require different acceptance criteria.",
            )}
          </p>
          <EvaluationMethod locale={l} />
          {block(
            "先定义什么算交付",
            "Define a complete answer",
            "完整性只检查两项明细和合计是否出现。准确性独立核算合计，320 加 180 应为 500 元。再检查各笔金额是否和原单一致。",
            "Completeness requires both line items and a total. Accuracy independently checks the sum of 320 and 180 against ¥500. Then verify the individual charges against the source.",
          )}
          <Quiz l={l} full />
          {block(
            "三类工作任务怎样评分",
            "Scoring three kinds of work",
            "我把每个任务拆成可单独判分的检查项。跨文件核对看推论能否回到原文，表格计算看数字能否独立复算，研究报告则检查导出后还能否追溯来源。",
            "I score each step separately. Cross-document review requires evidence for each inference. Spreadsheet work requires independent recomputation. Reports must preserve references through export.",
          )}
          <EvidenceReconciliation locale={l} />
          <NumericalReliability locale={l} />
          <SourceTraceability locale={l} />
          {block(
            "评测结果如何影响产品决策",
            "Using results to decide where to deploy",
            "如果明细正确、汇总出错，可以把加总交给计算工具，再用同一份表复测。如果同一张发票出现两次，AI 可以找出对应行，是否实际重复付款仍由人核查。上线前还要把复核和返工时间计入成本，判断引入工具到底节省了多少工作。",
            "If the line items are right but the sum is wrong, delegate arithmetic to a calculator and rerun the same ledger. AI can flag matching invoice IDs. A reviewer checks whether money moved twice. Include review and rework in the pilot before measuring the time saved.",
          )}
          <DeploymentDecisionFlow locale={l} />
        </>
      );
    case 3:
      return (
        <>
          {block(
            "先数合格交付，再算节省",
            "Count accepted work first",
            "以投研团队整理尽调材料为例，每件任务交付一份附原文出处的公司摘要。下文用假设值做敏感性分析，未采用客户实测数据。只有质量达标、按时交付的任务才计入工作量。客户要扣掉人工复核和维护记录的时间，供应商还要承担重试和专家兜底的开销。",
            "Consider an investment team producing one source-linked diligence brief per company. All inputs are illustrative assumptions. Count only on-time work that meets the quality bar. Deduct human review and record keeping from time saved. The supplier pays for retries and specialist intervention.",
          )}
          {block(
            "替代方案会改变价格",
            "The alternative sets the ceiling",
            "独立工具在试点时可能比手工快很多。续约时，客户已能在办公套件里完成初稿，独立工具只值它额外省下的时间。试点就应让两种工具处理同一批任务，记录到最终验收用了多久。",
            "A standalone tool may beat manual work in a pilot. By renewal, the office suite may draft the same brief. Measure the incremental saving by timing both tools on the same tasks through final acceptance.",
          )}
          <Price l={l} full />
          {block(
            "两条价格线怎么算？",
            "How the two prices are calculated",
            "客户按每小时 400 元计算节省，只认可其中一半，再扣内部成本（首年 3 万、续约 1 万元）。正常续约时，1,200 件 × 0.5 小时 × 400 元 × 50% − 1 万元，得到 11 万元。",
            "The buyer recognizes half of time saved at ¥400 per hour, less internal costs of ¥30,000 initially or ¥10,000 at renewal. At renewal, 1,200 × 0.5 hours × ¥400 × 50% less ¥10,000 gives ¥110,000.",
          )}
          <p>
            {t(
              "供应商固定成本首年 4 万、续约 1.2 万元。扣掉 10% 渠道分成并预留 30% 目标贡献后，收入的 60% 可覆盖成本。正常续约下限为（12,000 + 1,200 × 22）÷ 60% = 64,000 元。",
              "Supplier fixed costs fall from ¥40,000 to ¥12,000. After a 10% channel share and a 30% target contribution, 60% covers costs. The renewal floor is (¥12,000 + 1,200 × ¥22) ÷ 60% = ¥64,000.",
            )}
          </p>
          {block(
            "同样差 1.4 万元，怎么谈？",
            "Two ¥14,000 gaps, two responses",
            "平台追赶时，客户上限降到 5 万元。要找办公套件仍做不好的任务，重新测算节时。长尾异常时，按每次专家介入 200 元、基础成本 12 元算，异常率从 5% 升到 20%，单件成本就从 22 元升到 52 元。此时应拆出疑难任务单独报价。",
            "When the platform catches up, the ceiling falls to ¥50,000. Retest time savings where the suite still struggles. With ¥12 base cost and ¥200 per intervention, an exception rate rising from 5% to 20% lifts unit cost from ¥22 to ¥52. Price difficult cases separately.",
          )}
          {block(
            "续约合同怎么定价？",
            "What should the renewal contract cover?",
            "标准摘要按验收件数计费，漏引或错引由供应商免费返工。材料互相矛盾、需要专家判断时，先由客户确认加价。试点期间分别记录两类任务的复核时间和返工次数，再决定哪些任务值得签年度保底量。",
            "Charge per accepted brief and correct citation errors at no extra cost. Get approval before billing for expert review of conflicting evidence. Track review time and rework separately for each group before committing to an annual minimum.",
          )}
          <aside>
            {t(
              "首年需要多少业务量？按基准假设，每年至少完成 1,527 件合格任务，客户可付上限才会覆盖供应商报价下限。",
              "At the baseline assumptions, the buyer’s ceiling first covers the supplier’s floor at 1,527 accepted tasks per year.",
            )}
          </aside>
        </>
      );
  }
}
