/**
 * Affiliate / recommended tools cards. Bilingual — label & description have en/zh.
 * Edit here, UI renders automatically.
 */
export type AffiliateCard = {
  id: string;
  url: string;
  labelEn: string;
  labelZh: string;
  descEn: string;
  descZh: string;
  icon?: string;
  badge?: "Sponsored" | "赞助" | null;
};

export const affiliates: AffiliateCard[] = [
  {
    id: "eor",
    url: "https://example.com/sg-eor",
    labelEn: "Singapore Compliant EOR Solution",
    labelZh: "新加坡合规 EOR 方案",
    descEn: "Haven't registered an entity in SG? Compare compliant EOR providers and legally hire local staff in as little as 3 days.",
    descZh: "尚未在 SG 注册实体？对比合规 EOR 服务商，3 天即可合法雇佣本地员工。",
    icon: "Building2",
    badge: "Sponsored",
  },
  {
    id: "remit",
    url: "https://example.com/remit",
    labelEn: "Cross-border Salary Remittance Comparison",
    labelZh: "跨境薪资汇款对比",
    descEn: "Compare Wise / OFX / bank wires for sending salary home — save 1–3% on hidden FX fees.",
    descZh: "从新加坡汇薪回家乡：对比 Wise / OFX / 银行电汇，省下 1~3% 隐性费用。",
    icon: "ArrowRightLeft",
  },
  {
    id: "immigration",
    url: "https://example.com/immigration",
    labelEn: "Full-service EP Renewal Management",
    labelZh: "EP 续签全程托管",
    descEn: "Flat-fee service: from SAT evaluation to online submission and HR document prep. Fastest turnaround ~2 weeks.",
    descZh: "一次付费服务：从 SAT 评估到在线递交与 HR 材料包，最快 2 周拿结果。",
    icon: "FileCheck2",
  },
];
