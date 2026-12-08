/**
 * MOM EP & S Pass 门槛数据 (Stage 1)
 * 所有数值来自官方公开指引 — 禁止硬编码、禁止估算。
 *
 * 插值策略:
 *   salary = start23 + (age - 23) * (start45 - start23) / 22
 *   结果四舍五入到整数新币。
 */

export type PassType = "EP" | "SPASS";
export type ApplicationType = "NEW" | "RENEWAL";
export type Regime = "2026" | "2027";
export type SectorTier = "GENERAL" | "FINANCIAL";

/** 年龄有效区间 */
export const AGE_MIN = 23;
export const AGE_MAX = 45;

/** Stage 1 门槛锚点 (23岁 / 45岁) */
interface ThresholdAnchor {
  age23: number;
  age45: number;
}

export const EP_THRESHOLDS: Record<Regime, Record<SectorTier, ThresholdAnchor>> = {
  "2026": {
    GENERAL: { age23: 5600, age45: 10700 },
    FINANCIAL: { age23: 6200, age45: 11800 },
  },
  "2027": {
    GENERAL: { age23: 6000, age45: 11500 },
    FINANCIAL: { age23: 6600, age45: 12700 },
  },
};

export const SPASS_THRESHOLDS: Record<Regime, Record<SectorTier, ThresholdAnchor>> = {
  "2026": {
    GENERAL: { age23: 3300, age45: 4800 },
    FINANCIAL: { age23: 3800, age45: 5650 },
  },
  "2027": {
    GENERAL: { age23: 3600, age45: 5100 },
    FINANCIAL: { age23: 4000, age45: 5650 },
  },
};

/**
 * 哪些 COMPASS C1 sector 属于金融服务业?
 * 来自 mom_c1_2027.pdf 原始行业分类。
 */
export const FINANCIAL_SECTORS: readonly string[] = [
  "Banking & Other Financial Services Activities n.e.c.",
  "Fund Management Activities & Activities Auxiliary to Financial Services",
  "Insurance, Reinsurance, Provident and Pension Funding",
] as const;

/** 合规门槛 */
export const COMPLIANCE = {
  /** Dependant's Pass 担保最低月薪 */
  DP_SALARY_MIN: 6000,
  /** 父母 LTVP 担保最低月薪 */
  PARENT_LTVP_SALARY_MIN: 12000,
  /** S Pass 月度 Levy (全额) */
  SPASS_LEVY_MONTHLY: 650,
  /** EP COMPASS 豁免月薪 (≥ 此值直接 PASS Stage 2) */
  EP_COMPASS_EXEMPT_SALARY: 22500,
  /** TECH EP 2027 年龄-薪资锚点 */
  TECH_EP_2027: {
    ageLow: 36,
    salaryYoung: 11500,
    salaryOld: 15499,
    /** C3 国籍占比最低分 (≥10) */
    minC3Score: 10,
  },
} as const;
