/**
 * FAQ entries. 双语结构 — UI 和 JSON-LD 共用。
 */
export type FaqItem = {
  qEn: string;
  qZh: string;
  aEn: string;
  aZh: string;
};

export const faq: FaqItem[] = [
  {
    qEn: "Does the fixed monthly salary include 13th month, bonus, or allowance?",
    qZh: "MOM 说的固定月薪包含 13 薪、奖金或补贴吗？",
    aEn: "No. The fixed monthly salary used for Stage 1 refers exclusively to base salary — it excludes 13th month, AWS (Annual Variable Supplement), commission, performance bonus, meal allowance, transport allowance, or any other variable / one-off items. COMPASS C1 also only considers fixed monthly salary.",
    aZh: "不包含。第一阶段 (Stage 1) 评估的固定月薪指每月固定发放的基本工资，不含 13 薪、AWS（年度浮动补贴）、佣金、奖金、餐补、交通补等浮动或一次性项目。COMPASS 的 C1 薪资基准也只看固定月薪部分。",
  },
  {
    qEn: "How does COMPASS work for small companies (< 25 total PMET)?",
    qZh: "小公司（PMET 总数 < 25 人）COMPASS 怎么算？",
    aEn: "MOM's 2026 guidance is clear: if total local + foreign PMET headcount is under 25, COMPASS C3 (local PMET share) and C4 (experience) are automatically locked at 10 points — no ratio-based calculation. C1, C2, C5, C6 are still scored normally. This evaluator already implements this rule.",
    aZh: "MOM 2026 年指引明确：若公司本地 + 外籍 PMET 总数 < 25 人，COMPASS 的 C3（本地 PMET 占比）和 C4（工作经验年数）自动锁定为 10 分，不再按比例计算。C1、C2、C5、C6 仍正常打分。本评估器已内置此规则。",
  },
  {
    qEn: "My salary meets S Pass threshold — why can't I sponsor dependants?",
    qZh: "我的月薪够了 S Pass 门槛，为什么带不了家属 (Dependant's Pass)？",
    aEn: "S Pass holders have not been eligible to sponsor a Dependant's Pass since Sep 2023. Only Employment Pass (EP) holders (≥ S$6,000 monthly salary) can sponsor a spouse and children under 21. Parent LTVP requires ≥ S$12,000. Meeting the S Pass Stage 1 threshold does not include DP / LTVP sponsorship.",
    aZh: "S Pass 持有者从 2023 年 9 月起不再具备 DP 担保资格。只有就业准证 (EP) 持有者（月薪 ≥ S$6,000）才能为配偶和 21 岁以下子女申请 DP；父母长期探访准证 (LTVP) 要求月薪 ≥ S$12,000。S Pass 候选人即使薪资达标第一阶段门槛，也无法享受 DP / LTVP 担保权益。",
  },
  {
    qEn: "Why does the 2027 EP threshold increase feel different at each age?",
    qZh: "2026 年预算中 EP 门槛涨幅为什么感觉不一样？",
    aEn: "The 2027 EP Stage 1 threshold rises approximately 7% from the 2026 level (General, age 30: from ~S$7,228 → S$7,750). However, because the increase is linearly interpolated between age 23 and age 45, the absolute dollar change differs at each age. Financial services see a slightly larger percentage increase. Renewal applicants have a grace period: renewals expiring before 2027-07 still use the 2026 threshold.",
    aZh: "2027 年 1 月起 EP 第一阶段门槛从 2026 年水平上调约 7%（一般行业、30 岁为例：从约 S$7,228 → S$7,750）。但涨幅是线性插值的，不同年龄段涨幅绝对值不同；金融服务业涨幅略大。续签 (Renewal) 有宽限期：2027-07 之前到期的续签仍走 2026 门槛。",
  },
  {
    qEn: "Do ICT postings or short-term assignments (≤1 month) need COMPASS?",
    qZh: "ICT 项目或外派短聘（≤1 个月）需要 COMPASS 评分吗？",
    aEn: "No. If the role is an ICT / short-term posting (≤1 month), COMPASS Stage 2 is directly exempt — passing Stage 1 is sufficient. Toggle 'ICT / ≤1 month posting' in this evaluator to auto-mark COMPASS EXEMPT.",
    aZh: "不需要。若职位属于 ICT / 短期外派（≤1 个月），COMPASS 第二阶段直接豁免 —— 只要通过第一阶段门槛即视为合格。本评估器勾选「ICT / 短聘」选项会自动标记 COMPASS EXEMPT。",
  },
];
