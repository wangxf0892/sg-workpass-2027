/**
 * Digital product config — edit here, UI reads from here.
 * CHECKOUT_URL supports Creem / Gumroad / Stripe Payment Link.
 * When gumroadOverlay=true, CHECKOUT_URL should be a Gumroad product page URL
 * (opens as popup); otherwise opens in a new tab.
 */

export type ProductItem = {
  titleEn: string;
  titleZh: string;
  descEn: string;
  descZh: string;
};

export type ProductFaqItem = {
  qEn: string;
  qZh: string;
  aEn: string;
  aZh: string;
};

export const product = {
  id: "ep-spass-checklist-2027",
  title: {
    en: "2027 Singapore EP / S Pass Application Checklist + Fill-in Templates",
    zh: "2027 新加坡 EP / S Pass 申请避坑全流程清单 + 填表模板",
  },
  price: 9,
  wasPrice: 29,
  currency: "USD",
  // --- Checkout ---
  // TODO: replace with real link before launch
  CHECKOUT_URL: "https://example.com/checkout/ep-spass-2027",
  // Gumroad-specific — if true, checkout opens via gumroad overlay popup.
  // Set false (or remove Gumroad query param) → opens in new tab.
  gumroadOverlay: true,

  // --- What's inside ---
  items: [
    {
      titleEn: "All 22 MOM Industries · Age Threshold Tables",
      titleZh: "22 个 MOM 行业完整年龄门槛表",
      descEn: "EP & S Pass · 23–45 · General vs Financial · 2026 vs 2027 side-by-side.",
      descZh: "EP & S Pass · 23–45 岁 · 一般 vs 金融 · 2026 vs 2027 对比。",
    },
    {
      titleEn: "Checklist · Item-by-Item Documents to Prepare",
      titleZh: "逐项打钩文件清单",
      descEn: "Passport, edu cert, payslips, company docs — every box ticked.",
      descZh: "护照、学历、薪资单、公司材料 — 每个文件都列清楚。",
    },
    {
      titleEn: "Top 20 Rejection Reasons & How to Avoid Them",
      titleZh: "20+ 高频拒签原因及规避",
      descEn: "Salary just below threshold, COMPASS miscalculated, incomplete docs, etc.",
      descZh: "薪资卡门槛、COMPASS 算错、材料缺失等典型踩坑。",
    },
    {
      titleEn: "myMOM / EP eService Red-box Fill-in Examples",
      titleZh: "myMOM / EP eService 红框填表示范",
      descEn: "Copy-paste field values & screenshots of exactly what MOM checks.",
      descZh: "字段填值示范 + MOM 审核红框命中点标注。",
    },
    {
      titleEn: "Full Timeline · From Offer to Collection",
      titleZh: "全流程时间线",
      descEn: "Week-by-week: SAT → submission → IPA → collection · renewal 2026 vs 2027.",
      descZh: "从 SAT 评估 → 递交 → IPA → 领卡 · 续签宽限期。",
    },
    {
      titleEn: "Bank / Insurance / Rental Pitfalls",
      titleZh: "银行 / 保险 / 租房避坑",
      descEn: "Salary crediting rules, INSURGENT/HR/PRU health card tiering, and tenancy red flags.",
      descZh: "薪转入行要求、医疗险等级、租房合同坑位。",
    },
  ] satisfies ProductItem[],

  // --- Landing page FAQ ---
  faq: [
    {
      qEn: "Does it include the 2027 latest C1 benchmark standards?",
      qZh: "包含 2027 最新 C1 标准吗？",
      aEn: "Yes. Salary thresholds are built on MOM Aug 2026 C1 benchmarks — the same data exported from the official PDF.",
      aZh: "是的。门槛数据基于 MOM 2026年8月 发布的 C1 基准 —— 与官方 PDF 逐字段一致。",
    },
    {
      qEn: "Is this for HR teams or individual applicants?",
      qZh: "适合 HR 还是个人申请者？",
      aEn: "Both. HR teams use it to prep candidates and filter early; individuals use it to avoid rejections and reduce agent fees.",
      aZh: "都适合。HR 团队用来前置筛选候选人；个人用来降低拒签率、省下中介费。",
    },
    {
      qEn: "What format do I get?",
      qZh: "交付什么格式？",
      aEn: "Instant download — a 40+ page PDF checklist + a Notion template you can duplicate into your own workspace.",
      aZh: "即时下载 —— 40 页+ PDF 清单 + 可复制到自己工作区的 Notion 模板。",
    },
    {
      qEn: "Do you offer refunds?",
      qZh: "支持退款吗？",
      aEn: "7-day refund guarantee · no questions asked. Email support@sg.wangdadi.xyz.",
      aZh: "7 天无条件退款 · support@sg.wangdadi.xyz。",
    },
  ] satisfies ProductFaqItem[],

  guarantee: {
    en: "Instant delivery via email · Free updates throughout 2027 · 7-day refund guarantee",
    zh: "邮件即时送达 · 2027 全年免费更新 · 7 天无条件退款",
  },
};
