import compassC1Raw from "../data/compass_c1_2027.json";
import {
  AGE_MAX,
  AGE_MIN,
  COMPLIANCE,
  EP_THRESHOLDS,
  FINANCIAL_SECTORS,
  SPASS_THRESHOLDS,
  type ApplicationType,
  type PassType,
  type Regime,
  type SectorTier,
} from "../data/thresholds";

// ------- 类型定义 -------

export interface CompassInputs {
  /** 教育背景 */
  education: "PHD" | "MASTER" | "BACHELOR_HIGH" | "BACHELOR_OTHER" | "DIPLOMA" | "OTHER";
  /** 相关工作经验年数 */
  relatedExperienceYears: number;
  /** 公司本地 PMET (SC+PR) 占比, 0 ~ 1 */
  localPmetRatio: number;
  /** 公司本地 + 外籍 PMET 总数 < 25 人 → C3/C4 自动锁定 */
  smallCompany?: boolean;
  /** 国籍多样性 bonus (C5) */
  diversityBonus?: boolean;
  /** 紧缺技能 bonus (C6) */
  skillsBonus?: boolean;
  /** 是否 ICT / ≤1个月 (COMPASS 豁免条件) */
  ictOrShortTerm?: boolean;
  /** 是否科技紧缺岗位 (Tech EP 提示) */
  techRole?: boolean;
}

export interface CalculatorInput {
  passType: PassType;
  applicationType: ApplicationType;
  /** YYYY-MM — NEW: 预计提交月, RENEWAL: 当前准证到期月 */
  targetDate: string;
  age: number;
  fixedMonthlySalary: number;
  /** COMPASS C1 里的行业名称 (如 "Accommodation") */
  sector: string;
  compass?: CompassInputs;
}

export interface Stage1Result {
  threshold: number;
  passed: boolean;
  gap: number;
}

export interface CompassResult {
  exempt: boolean;
  c1: { p65: number; p90: number; score: number };
  c2: number;
  c3: number;
  c4: number;
  c5: number;
  c6: number;
  total: number;
  passed: boolean;
  exemptReason?: string;
}

export interface ComplianceResult {
  dpPass: boolean;
  parentLtvpPass: boolean;
  spassLevyMonthly?: number;
  spassQuotaNote?: string;
  techEpHint?: {
    salaryThreshold: number;
    note: string;
  };
}

export interface CalculatorOutput {
  regime: Regime;
  compassC1Version: string;
  sectorTier: SectorTier;
  stage1: Stage1Result;
  compass?: CompassResult;
  compliance: ComplianceResult;
  diagnostics: string[];
  /** 最终整体 PASS / FAIL 判定 */
  overallPass: boolean;
}

// ------- 工具函数 -------

/** YYYY-MM → 可比较的整数 */
function ymKey(ym: string): number {
  const [y, m] = ym.split("-").map(Number);
  return y * 100 + m;
}

function clamp(n: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, n));
}

/** 线性插值 → 整数 */
function lerpInt(start: number, end: number, t: number): number {
  return Math.round(start + (end - start) * t);
}

/** 年龄插值: 23→age45, 每岁 step */
function interpolateByAge(
  anchor: { age23: number; age45: number },
  age: number,
): number {
  const a = clamp(age, AGE_MIN, AGE_MAX);
  const t = (a - AGE_MIN) / (AGE_MAX - AGE_MIN);
  return lerpInt(anchor.age23, anchor.age45, t);
}

export function isFinancialSector(sector: string): boolean {
  return (FINANCIAL_SECTORS as readonly string[]).includes(sector);
}

// ------- 核心逻辑 -------

/** 判断 Stage 1 门槛版本 (2026 / 2027) */
export function resolveRegime(
  passType: PassType,
  applicationType: ApplicationType,
  targetDate: string,
): Regime {
  const k = ymKey(targetDate);
  // 用户规则:
  // - NEW 且 >= 2027-01 → 2027
  // - RENEWAL 且 >= 2028-01 → 2027
  // - 否则 → 2026
  if (applicationType === "NEW" && k >= ymKey("2027-01")) return "2027";
  if (applicationType === "RENEWAL" && k >= ymKey("2028-01")) return "2027";
  return "2026";
}

/** COMPASS C1 基准版本描述 (总是 Aug 2026 发布的 2027 基准) */
export function compassC1VersionLabel(
  applicationType: ApplicationType,
  targetDate: string,
): string {
  const k = ymKey(targetDate);
  // NEW >= 2027-01 或 RENEWAL >= 2027-07 → "Aug 2026 发布的 2027版 C1 基准"
  const eligible =
    (applicationType === "NEW" && k >= ymKey("2027-01")) ||
    (applicationType === "RENEWAL" && k >= ymKey("2027-07"));
  return eligible
    ? "Aug 2026 released 2027 COMPASS C1 benchmarks"
    : "Aug 2026 released 2027 COMPASS C1 benchmarks (applies to this assessment)";
}

/** Stage 1 门槛计算 */
export function computeStage1(
  passType: PassType,
  regime: Regime,
  age: number,
  salary: number,
  tier: SectorTier,
): Stage1Result {
  const table = passType === "EP" ? EP_THRESHOLDS : SPASS_THRESHOLDS;
  const anchor = table[regime][tier];
  const threshold = interpolateByAge(anchor, age);
  const gap = salary - threshold;
  return { threshold, passed: gap >= 0, gap };
}

// ------- COMPASS C1 -------

type CompassC1Data = Record<
  string,
  Record<string, { p65: number; p90: number }>
>;
const C1_DATA = compassC1Raw as CompassC1Data;

export function getCompassC1(
  sector: string,
  age: number,
  salary: number,
): { p65: number; p90: number; score: number } | null {
  const sectorData = C1_DATA[sector];
  if (!sectorData) return null;
  const a = clamp(age, AGE_MIN, AGE_MAX).toString();
  const row = sectorData[a];
  if (!row) return null;
  // p90 → 20, p65 → 10, < p65 → 0
  let score = 0;
  if (salary >= row.p90) score = 20;
  else if (salary >= row.p65) score = 10;
  return { p65: row.p65, p90: row.p90, score };
}

// ------- COMPASS C2 ~ C6 -------

function scoreC2(edu: CompassInputs["education"]): number {
  switch (edu) {
    case "PHD":
    case "MASTER":
      return 20;
    case "BACHELOR_HIGH":
      return 10;
    default:
      return 0;
  }
}

function scoreC3(localRatio: number, smallCompany: boolean): number {
  if (smallCompany) return 10; // 锁定
  if (localRatio >= 0.5) return 20;
  if (localRatio >= 0.3) return 10;
  return 0;
}

function scoreC4(years: number, smallCompany: boolean): number {
  if (smallCompany) return 10; // 锁定
  if (years >= 8) return 20;
  if (years >= 5) return 10;
  return 0;
}

function scoreC5(
  diversityBonus: boolean | undefined,
  localRatio: number,
): number {
  if (!diversityBonus) return 0;
  // "C3国籍占比 ≥ 1/3" → 降为 10
  if (localRatio >= 1 / 3) return 10;
  return 20;
}

function scoreC6(skillsBonus: boolean | undefined): number {
  return skillsBonus ? 10 : 0;
}

// ------- COMPASS 主计算 -------

export function computeCompass(
  salary: number,
  sector: string,
  age: number,
  inputs: CompassInputs,
): CompassResult {
  const diagnostics: string[] = [];
  // 豁免检查
  if (salary >= COMPLIANCE.EP_COMPASS_EXEMPT_SALARY || inputs.ictOrShortTerm) {
    const reason =
      salary >= COMPLIANCE.EP_COMPASS_EXEMPT_SALARY
        ? `Monthly salary ≥ S$${COMPLIANCE.EP_COMPASS_EXEMPT_SALARY.toLocaleString()}`
        : "ICT role / ≤1 month position";
    return {
      exempt: true,
      exemptReason: reason,
      c1: { p65: 0, p90: 0, score: 0 },
      c2: 0,
      c3: 0,
      c4: 0,
      c5: 0,
      c6: 0,
      total: 60,
      passed: true,
    };
  }

  const c1 = getCompassC1(sector, age, salary);
  if (!c1) {
    // 没找到这个 sector 的 C1 数据
    diagnostics.push(
      `WARNING: No COMPASS C1 data for sector "${sector}" — C1 score treated as 0.`,
    );
  }

  const c1Final = c1 ?? { p65: 0, p90: 0, score: 0 };
  const c2 = scoreC2(inputs.education);
  const c3 = scoreC3(inputs.localPmetRatio, !!inputs.smallCompany);
  const c4 = scoreC4(inputs.relatedExperienceYears, !!inputs.smallCompany);
  const c5 = scoreC5(!!inputs.diversityBonus, inputs.localPmetRatio);
  const c6 = scoreC6(inputs.skillsBonus);

  const total = c1Final.score + c2 + c3 + c4 + c5 + c6;
  return {
    exempt: false,
    c1: c1Final,
    c2,
    c3,
    c4,
    c5,
    c6,
    total,
    passed: total >= 40,
  };
}

// ------- 附加合规检查 -------

export function checkCompliance(
  passType: PassType,
  salary: number,
  age: number,
  techRole: boolean | undefined,
  regime: Regime,
): ComplianceResult {
  const result: ComplianceResult = {
    dpPass: salary >= COMPLIANCE.DP_SALARY_MIN,
    parentLtvpPass: salary >= COMPLIANCE.PARENT_LTVP_SALARY_MIN,
  };

  if (passType === "SPASS") {
    result.spassLevyMonthly = COMPLIANCE.SPASS_LEVY_MONTHLY;
    result.spassQuotaNote =
      "Employer must have sufficient S Pass quota (Dependency Ratio Ceiling).";
  }

  if (passType === "EP" && techRole && regime === "2027") {
    // 36 岁以下用 salaryYoung, 45+ 用 salaryOld, 中间线性插值
    const { ageLow, salaryYoung, salaryOld, minC3Score } = COMPLIANCE.TECH_EP_2027;
    const t = clamp((clamp(age, ageLow, AGE_MAX) - ageLow) / (AGE_MAX - ageLow), 0, 1);
    const threshold = lerpInt(salaryYoung, salaryOld, t);
    result.techEpHint = {
      salaryThreshold: threshold,
      note: `5-year Tech EP: salary ≥ S$${threshold.toLocaleString()} (age ${age}) + COMPASS C3 ≥ ${minC3Score} pts.`,
    };
  }

  return result;
}

// ------- 差距诊断 -------

function buildDiagnostics(
  input: CalculatorInput,
  stage1: Stage1Result,
  compass: CompassResult | undefined,
  compliance: ComplianceResult,
): string[] {
  const msgs: string[] = [];

  if (!stage1.passed) {
    msgs.push(
      `Stage 1 FAIL — monthly salary is S$${Math.abs(stage1.gap).toLocaleString()} below the ${
        input.passType
      } ${stage1.threshold.toLocaleString()} threshold.`,
    );
  } else {
    msgs.push(
      `Stage 1 PASS — salary exceeds threshold by S$${stage1.gap.toLocaleString()}.`,
    );
  }

  if (input.passType === "EP" && compass && !compass.exempt) {
    if (!compass.passed) {
      const needed = 40 - compass.total;
      msgs.push(
        `COMPASS FAIL — ${compass.total}/60 (need ≥40). Short by ${needed} pts.`,
      );
      // 如果只差 10 分, 提示可以加薪到 p65 / p90
      if (needed === 10) {
        msgs.push(
          `💡 Tip: +10 pts could come from raising salary to C1 p65 (S$${compass.c1.p65.toLocaleString()}) or adding an education credential.`,
        );
      } else if (needed <= 20) {
        msgs.push(
          `💡 Tip: +${needed} pts could come from raising salary to C1 p65 (10 pts → S$${compass.c1.p65.toLocaleString()}) or p90 (20 pts → S$${compass.c1.p90.toLocaleString()}).`,
        );
      }
    } else {
      msgs.push(`COMPASS PASS — ${compass.total}/60.`);
    }
  } else if (compass?.exempt) {
    msgs.push(`COMPASS EXEMPT — ${compass.exemptReason}.`);
  }

  if (!compliance.dpPass) {
    msgs.push(
      `Dependant's Pass NOT supported (need ≥ S$${COMPLIANCE.DP_SALARY_MIN.toLocaleString()}).`,
    );
  }
  if (!compliance.parentLtvpPass) {
    msgs.push(
      `Parent LTVP NOT supported (need ≥ S$${COMPLIANCE.PARENT_LTVP_SALARY_MIN.toLocaleString()}).`,
    );
  }
  if (compliance.techEpHint) {
    msgs.push(compliance.techEpHint.note);
  }

  return msgs;
}

// ------- 主入口 -------

export function evaluate(input: CalculatorInput): CalculatorOutput {
  // 1. 版本判断
  const regime = resolveRegime(input.passType, input.applicationType, input.targetDate);
  const c1Version = compassC1VersionLabel(input.applicationType, input.targetDate);

  // 2. 行业分类 (General vs Financial)
  const sectorTier: SectorTier = isFinancialSector(input.sector) ? "FINANCIAL" : "GENERAL";

  // 3. Stage 1
  const stage1 = computeStage1(
    input.passType,
    regime,
    input.age,
    input.fixedMonthlySalary,
    sectorTier,
  );

  // 4. COMPASS (仅 EP)
  let compass: CompassResult | undefined;
  if (input.passType === "EP" && input.compass) {
    compass = computeCompass(
      input.fixedMonthlySalary,
      input.sector,
      input.age,
      input.compass,
    );
  }

  // 5. 合规
  const compliance = checkCompliance(
    input.passType,
    input.fixedMonthlySalary,
    input.age,
    input.compass?.techRole,
    regime,
  );

  // 6. 综合
  // Stage 1 必须过; COMPASS 仅 EP 需过(或豁免)
  let overallPass = stage1.passed;
  if (input.passType === "EP" && compass) {
    overallPass = overallPass && compass.passed;
  }

  const diagnostics = buildDiagnostics(input, stage1, compass, compliance);

  return {
    regime,
    compassC1Version: c1Version,
    sectorTier,
    stage1,
    compass,
    compliance,
    diagnostics,
    overallPass,
  };
}
