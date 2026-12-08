/**
 * Bilingual dictionary (EN / 中文).
 * Keys are English; values are { en, zh }.
 * Components consume: `t(key, lang)`.
 */

export type Lang = "en" | "zh";

export const dict = {
  // --- Brand / Header ---
  brand: { en: "SG WorkPass 2027", zh: "新加坡 EP & SP 2027 评估" },
  subtitle: { en: "MOM 2027 Threshold & COMPASS Evaluator", zh: "MOM 2027 薪资门槛 & COMPASS 计分器" },
  badge: { en: "Updated for Singapore Budget 2026 & MOM Aug 2026 C1 Benchmarks", zh: "已更新：2026 新加坡财政预算 & MOM 2026年8月 COMPASS C1 基准" },
  switchLang: { en: "中文", zh: "English" },

  // --- Pass type tabs ---
  ep: { en: "Employment Pass (EP)", zh: "就业准证 (EP)" },
  spass: { en: "S Pass", zh: "S 准证" },

  // --- Application type ---
  applicationType: { en: "Application Type", zh: "申请类型" },
  newApplication: { en: "New Application", zh: "新申请" },
  renewal: { en: "Renewal", zh: "续签" },
  targetDate: { en: "Target Date (Submit Month / Expiry Month)", zh: "目标月份（新申请：预计提交月；续签：当前到期月）" },
  regimeHint2027: { en: "→ 2027 MOM threshold applies", zh: "→ 适用 2027 MOM 门槛" },
  regimeHint2026: { en: "→ 2026 MOM threshold applies", zh: "→ 适用 2026 MOM 门槛" },

  // --- Candidate info ---
  candidateInfo: { en: "Candidate Profile", zh: "候选人信息" },
  age: { en: "Age", zh: "年龄" },
  monthlySalary: { en: "Fixed Monthly Salary (SGD)", zh: "固定月薪（新加坡元）" },
  sector: { en: "MOM Industry / Sector", zh: "MOM 所属行业" },
  financialSectorTag: { en: "Financial Services", zh: "金融服务业" },
  generalSectorTag: { en: "General", zh: "一般行业" },

  // --- COMPASS card ---
  compassExpand: { en: "COMPASS (Stage 2) — required when salary < S$22,500", zh: "COMPASS 第二阶段 — 月薪 < S$22,500 时必填" },
  education: { en: "Education (C2)", zh: "学历 (C2)" },
  eduPhd: { en: "PhD / Post-grad", zh: "博士 / 博士后" },
  eduMaster: { en: "Master's", zh: "硕士" },
  eduBachelorHigh: { en: "Bachelor's (top-tier)", zh: "本科（知名院校）" },
  eduBachelorOther: { en: "Bachelor's", zh: "本科" },
  eduDiploma: { en: "Diploma / Polytechnic", zh: "大专 / 理工学院" },
  eduOther: { en: "Other", zh: "其他" },
  localRatio: { en: "Local PMET (SC+PR) share (C3)", zh: "本地 PMET（公民+PR）占比 (C3)" },
  localRatioTip: { en: "Share of Singapore Citizens + Permanent Residents among PMET employees.", zh: "PMET 员工中新加坡公民 + 永久居民的占比。" },
  expYears: { en: "Relevant Work Experience Years (C4)", zh: "相关工作经验年数 (C4)" },
  expYearsTip: { en: "Full-time professional experience relevant to the role.", zh: "与目标岗位相关的全职专业工作经验。" },
  smallCompany: { en: "Small company (< 25 total PMET)", zh: "小微企业（PMET 总数 < 25 人）" },
  smallCompanyTip: { en: "C3 and C4 are automatically locked at 10 points for small companies.", zh: "小微企业 C3、C4 自动锁定为 10 分。" },
  diversityBonus: { en: "Nationality diversity bonus (C5)", zh: "国籍多样性加分 (C5)" },
  diversityBonusTip: { en: "+20 pts. If C3 local share ≥ 1/3, drops to +10.", zh: "+20 分；若本地 PMET 占比 ≥ 1/3，降为 +10 分。" },
  skillsBonus: { en: "Skills bonus (C6)", zh: "紧缺行业/技能加分 (C6)" },
  skillsBonusTip: { en: "+10 pts for roles on the MOM Skills Shortage list.", zh: "MOM 紧缺行业/岗位 +10 分。" },
  ictOrShortTerm: { en: "ICT / ≤1 month posting", zh: "ICT 项目 / ≤1个月短聘" },
  ictOrShortTermTip: { en: "Triggers COMPASS exemption (Stage 2 auto-pass if Stage 1 passed).", zh: "触发 COMPASS 豁免（Stage 1 通过则 Stage 2 自动通过）。" },
  techRole: { en: "Tech role (for 5-year Tech EP hint)", zh: "科技紧缺岗位（提示 5 年期 Tech EP 门槛）" },

  // --- Results panel ---
  resultsTitle: { en: "Real-time Assessment", zh: "实时评估结果" },
  eligible: { en: "ELIGIBLE", zh: "符合申请条件" },
  notEligible: { en: "NOT ELIGIBLE", zh: "暂未达标" },
  passed: { en: "PASS", zh: "通过" },
  failed: { en: "FAIL", zh: "未通过" },
  stage1Title: { en: "Stage 1 — Salary Threshold", zh: "第一阶段 — 薪资门槛" },
  stage1YourSalary: { en: "Your salary", zh: "你的薪资" },
  stage1ThresholdNow: { en: "Stage 1 threshold (current)", zh: "Stage 1 门槛（当前规则）" },
  stage1ThresholdOld: { en: "Stage 1 threshold (previous)", zh: "Stage 1 门槛（上一规则）" },
  gapAhead: { en: "Salary above threshold by", zh: "薪资超出门槛" },
  gapBehind: { en: "Salary below threshold by", zh: "薪资距门槛还差" },
  compassTitle: { en: "Stage 2 — COMPASS Score", zh: "第二阶段 — COMPASS 计分" },
  compassTotal: { en: "Total / 40", zh: "总分 / 40" },
  compassExemptBadge: { en: "EXEMPT", zh: "已豁免" },
  compassShortBy: { en: "Short by", zh: "还差" },
  compassReachP65Tip: { en: "Reach C1 p65 for +10 pts → S$", zh: "加薪到 C1 p65 档位（+10 分）需 S$" },
  compassReachP90Tip: { en: "Reach C1 p90 for +20 pts → S$", zh: "加薪到 C1 p90 档位（+20 分）需 S$" },

  // --- HR cards ---
  hrCards: { en: "HR & Compliance", zh: "合规 & HR 提示" },
  dpTitle: { en: "Dependant's Pass (DP)", zh: "家属准证 (DP)" },
  dpPass: { en: "Eligible (≥ S$6,000)", zh: "可担保（≥ S$6,000）" },
  dpFail: { en: "Not eligible (need ≥ S$6,000)", zh: "不可担保（需 ≥ S$6,000）" },
  ltvpTitle: { en: "Parent LTVP", zh: "父母长期探访准证 (LTVP)" },
  ltvpPass: { en: "Eligible (≥ S$12,000)", zh: "可担保（≥ S$12,000）" },
  ltvpFail: { en: "Not eligible (need ≥ S$12,000)", zh: "不可担保（需 ≥ S$12,000）" },
  spassLevy: { en: "S Pass Levy: S$650 / month (with quota)", zh: "S Pass Levy：S$650/月 + 公司配额" },
  techEpHint: { en: "5-year Tech EP: S$THRESHOLD + C3 ≥ 10 pts", zh: "5年期 Tech EP：S$THRESHOLD + C3 ≥ 10 分" },
  shareResult: { en: "Copy Shareable Link", zh: "复制分享链接" },
  shareCopied: { en: "Copied!", zh: "已复制！" },

  // --- Bottom section: Thresholds table ---
  tableTitle: { en: "EP & S Pass Salary Thresholds by Age (2026 vs 2027)", zh: "EP & S Pass 全年龄薪资门槛对照表 (2026 vs 2027)" },
  ageCol: { en: "Age", zh: "年龄" },
  regenGen: { en: "General", zh: "一般行业" },
  regenFin: { en: "Financial", zh: "金融服务业" },
  pct: { en: "Δ%", zh: "涨幅" },
  tableNote: { en: "* Δ% is relative to General 2026 at the same age. Financial sector may differ. Linear interpolation 23→45.", zh: "* Δ% 以同年龄 General 2026 为基准，金融服务业涨幅略有不同。年龄门槛采用 23→45 线性插值。" },

  // --- FAQ ---
  faqTitle: { en: "Frequently Asked Questions", zh: "高频问题 (FAQ)" },

  // --- Affiliates ---
  affiliatesTitle: { en: "Next Steps & Recommended Tools", zh: "下一步 & 推荐工具" },

  // --- Compliance footer ---
  complianceTitle: { en: "Compliance Notice & Official Source", zh: "合规声明 & 官方溯源" },
  complianceBody: {
    en: "This evaluator is based on Singapore MOM announcements as of late 2026 (Budget 2026 & Aug 2026 COMPASS C1 Benchmarks).",
    zh: "本评估器基于新加坡 MOM 2026 年末公开公告（Budget 2026 与 Aug 2026 COMPASS C1 基准）构建。",
  },
  complianceBody2: {
    en: "For official assessment, always submit through MOM's EP eService SAT.",
    zh: "官方评估请务必通过 MOM EP eService SAT 系统递交。",
  },
  momEpLink: { en: "MOM Employment Pass", zh: "MOM 就业准证" },
  momSpassLink: { en: "MOM S Pass", zh: "MOM S 准证" },
  copyright: {
    en: "© 2026 sg.wangdadi.xyz · Built on public MOM guidance · Not a substitute for official MOM assessment.",
    zh: "© 2026 sg.wangdadi.xyz · 基于 MOM 公开指引 · 不能替代官方评估。",
  },

  // --- Digital product (ChecklistOfferCard + StickyOfferBar + Checklist landing) ---
  prodOfferEligible: {
    en: "Eligible? Download the Complete 2027 Checklist & Avoid 3 Months of Delays",
    zh: "已达标？下载完整避坑清单，少走 3 个月弯路",
  },
  prodOfferNotEligible: {
    en: "Not Yet Eligible? Don't Risk a Rejection — See How to Bridge the Gap",
    zh: "暂未达标？别盲目提交！看清单内的 COMPASS 补分与避坑方案",
  },
  prodOfferSubtitle: {
    en: "2027 Singapore EP / S Pass Application Checklist + Fill-in Templates",
    zh: "《2027 新加坡 EP / S Pass 申请避坑全流程清单 + 填表模板》",
  },
  prodPrice: { en: "$9", zh: "$9" },
  prodWasPrice: { en: "$29", zh: "$29" },
  prodInstantBadge: {
    en: "Instant PDF + Notion Template Download",
    zh: "即时下载 PDF + Notion 模板",
  },
  prodPreviewBtn: { en: "Preview Table of Contents & Red-box Example", zh: "预览清单目录与红框示范" },
  prodBuyBtn: { en: "Get Instant Access — $9", zh: "立即获取 — $9" },
  prodGuarantee: {
    en: "Instant delivery via email · Free updates throughout 2027 · 7-day refund guarantee",
    zh: "邮件即时送达 · 2027 全年免费更新 · 7 天无条件退款",
  },
  prodCloseModal: { en: "Close", zh: "关闭" },
  prodStickyBar: {
    en: "$9 — Get the 2027 EP/S Pass No-Pitfall Checklist →",
    zh: "$9 获取 2027 EP/S Pass 避坑全流程清单 →",
  },
  prodStickyClose: { en: "Close", zh: "关闭" },

  // Checklist landing page
  checkHeroTitle: {
    en: "The 2027 Singapore EP / S Pass No-Pitfall Checklist",
    zh: "2027 新加坡 EP / S Pass 避坑全流程清单",
  },
  checkHeroSub: {
    en: "Stop guessing. One PDF + Notion template with 6 modules, 40+ pitfalls flagged, and red-box myMOM form examples.",
    zh: "告别猜测。一份 PDF + Notion 模板，6 大模块、40+ 坑位标注、myMOM 填表红框示范。",
  },
  checkFreeCalc: { en: "Try the Free Eligibility Calculator →", zh: "先试免费达标计算器 →" },
  checkBuyNow: { en: "Buy Now — $9", zh: "立即购买 — $9" },
  checkFaqTitle: { en: "Buyer FAQ", zh: "买家常见问题" },
  checkBackHome: { en: "← Back to Free Calculator", zh: "← 返回免费计算器" },
  checkBackTop: { en: "← Try Free First", zh: "← 先试免费计算器" },

  // --- Stage 1 bar dynamic regime labels ---
  thresholdCurrent: { en: "Threshold", zh: "门槛" },
  sectorGeneral: { en: "General", zh: "一般行业" },
  sectorFinancial: { en: "Financial", zh: "金融服务业" },

  // --- Misc remaining mixed strings ---
  hrTag: { en: "HR", zh: "HR" }, // 行业通用缩写, 保持原样
  prodDigitalGuide: { en: "⭐ Digital Guide", zh: "⭐ 数字指南" },
  prodPdf: { en: "PDF", zh: "PDF" }, // 行业通用缩写
  sponsored: { en: "Sponsored", zh: "赞助" },

  // --- Table full column headers ---
  tableHeadAge: { en: "Age", zh: "年龄" },
  tableHeadRegimeGeneral: { en: "General", zh: "一般行业" },
  tableHeadRegimeFinancial: { en: "Financial", zh: "金融服务业" },
  tableHeadRegimeGenShort: { en: "General", zh: "一般" },
  tableHeadRegimeFinShort: { en: "Financial", zh: "金融" },
};

// --- Industry name translation table (22 MOM industries) ---
export const sectorNames: Record<string, { en: string; zh: string }> = {
  "Accommodation": { en: "Accommodation", zh: "酒店住宿业" },
  "Administrative & Support Service Activities": { en: "Administrative & Support", zh: "行政与支持服务业" },
  "Air & Sea Transport": { en: "Air & Sea Transport", zh: "航空与海运业" },
  "Banking & Other Financial Services Activities n.e.c.": { en: "Banking & Other Financial Services", zh: "银行与其他金融服务" },
  "Construction": { en: "Construction", zh: "建筑业" },
  "Estate Agency": { en: "Estate Agency", zh: "房地产代理业" },
  "Exhibitions, Conferences & Convention Organisers": { en: "Exhibitions & Conferences", zh: "展览与会议业" },
  "Food Processing": { en: "Food Processing", zh: "食品加工业" },
  "Fund Management Activities & Activities Auxiliary to Financial Services": { en: "Fund Management & Financial Auxiliary", zh: "基金管理与金融辅助业" },
  "Info-communications (Financial & Insurance Activities)": { en: "Info-comm (Fin/Ins)", zh: "信息通讯（金融/保险）" },
  "Info-communications (Infocomm & Media Services)": { en: "Info-comm (Media)", zh: "信息通讯（媒体）" },
  "Insurance, Reinsurance, Provident and Pension Funding": { en: "Insurance & Provident Fund", zh: "保险、再保险与公积金业" },
  "Land Transport": { en: "Land Transport", zh: "陆路运输业" },
  "Marine & Offshore": { en: "Marine & Offshore", zh: "海洋与离岸工程" },
  "Manufacturing": { en: "Manufacturing", zh: "制造业" },
  "Professional Services": { en: "Professional Services", zh: "专业服务业" },
  "Real Estate Activities": { en: "Real Estate", zh: "房地产业" },
  "Retail": { en: "Retail", zh: "零售业" },
  "Security & Investigation Activities": { en: "Security & Investigation", zh: "安保与调查业" },
  "Wholesale Trade": { en: "Wholesale Trade", zh: "批发业" },
  "Utilities": { en: "Utilities", zh: "公用事业" },
  "Other Services Activities": { en: "Other Services", zh: "其他服务业" },
};

export type DictKey = keyof typeof dict;
export const t = (key: DictKey, lang: Lang): string => dict[key][lang];
