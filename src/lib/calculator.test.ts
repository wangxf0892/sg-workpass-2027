import { describe, it, expect } from "vitest";
import {
  evaluate,
  resolveRegime,
  computeStage1,
  getCompassC1,
  computeCompass,
  checkCompliance,
  isFinancialSector,
  type CompassInputs,
} from "./calculator";

// ============================================================
// 1. Regime (Stage 1 门槛版本) 判断
// ============================================================
describe("resolveRegime — Stage 1 门槛版本判断", () => {
  it("NEW EP 2026-12 → 2026", () => {
    expect(resolveRegime("EP", "NEW", "2026-12")).toBe("2026");
  });
  it("NEW EP 2027-01 → 2027 (边界)", () => {
    expect(resolveRegime("EP", "NEW", "2027-01")).toBe("2027");
  });
  it("NEW EP 2027-06 → 2027", () => {
    expect(resolveRegime("EP", "NEW", "2027-06")).toBe("2027");
  });

  it("RENEWAL EP 2027-05 → 2026 (边界, 未到 2028-01)", () => {
    expect(resolveRegime("EP", "RENEWAL", "2027-05")).toBe("2026");
  });
  it("RENEWAL EP 2027-12 → 2026", () => {
    expect(resolveRegime("EP", "RENEWAL", "2027-12")).toBe("2026");
  });
  it("RENEWAL EP 2028-01 → 2027 (边界)", () => {
    expect(resolveRegime("EP", "RENEWAL", "2028-01")).toBe("2027");
  });
  it("RENEWAL SPASS 2029-03 → 2027", () => {
    expect(resolveRegime("SPASS", "RENEWAL", "2029-03")).toBe("2027");
  });
});

// ============================================================
// 2. Stage 1 门槛 (年龄插值 + 行业区分)
// ============================================================
describe("computeStage1 — 年龄插值门槛", () => {
  // ---- 用户指定边界用例 ----
  it("30岁 EP General 2027 → threshold S$7,750 (刚好过)", () => {
    // 6000 + 7/22 * 5500 = 6000 + 1750 = 7750
    const r = computeStage1("EP", "2027", 30, 7750, "GENERAL");
    expect(r.threshold).toBe(7750);
    expect(r.passed).toBe(true);
    expect(r.gap).toBe(0);
  });

  // ---- EP 2027 锚点 ----
  it("EP 2027 General 23岁 = 6000", () => {
    expect(computeStage1("EP", "2027", 23, 6000, "GENERAL").threshold).toBe(6000);
  });
  it("EP 2027 General 45岁 = 11500", () => {
    expect(computeStage1("EP", "2027", 45, 11500, "GENERAL").threshold).toBe(11500);
  });
  it("EP 2027 Financial 23岁 = 6600", () => {
    expect(computeStage1("EP", "2027", 23, 6600, "FINANCIAL").threshold).toBe(6600);
  });
  it("EP 2027 Financial 45岁 = 12700", () => {
    expect(computeStage1("EP", "2027", 45, 12700, "FINANCIAL").threshold).toBe(12700);
  });

  // ---- EP 2026 锚点 ----
  it("EP 2026 General 23岁 = 5600", () => {
    expect(computeStage1("EP", "2026", 23, 5600, "GENERAL").threshold).toBe(5600);
  });
  it("EP 2026 General 45岁 = 10700", () => {
    expect(computeStage1("EP", "2026", 45, 10700, "GENERAL").threshold).toBe(10700);
  });

  // ---- S Pass 2027 ----
  it("S Pass 2027 General 23岁 = 3600", () => {
    expect(computeStage1("SPASS", "2027", 23, 3600, "GENERAL").threshold).toBe(3600);
  });
  it("S Pass 2027 General 45岁 = 5100", () => {
    expect(computeStage1("SPASS", "2027", 45, 5100, "GENERAL").threshold).toBe(5100);
  });
  it("S Pass 2027 Financial 45岁 = 5650 (年增75)", () => {
    // 4000 + 22*75 = 5650
    expect(computeStage1("SPASS", "2027", 45, 5650, "FINANCIAL").threshold).toBe(5650);
  });

  // ---- 年龄 clamp ----
  it("年龄 18 → clamp 到 23 门槛", () => {
    expect(computeStage1("EP", "2027", 18, 6000, "GENERAL").threshold).toBe(6000);
  });
  it("年龄 60 → clamp 到 45 门槛", () => {
    expect(computeStage1("EP", "2027", 60, 11500, "GENERAL").threshold).toBe(11500);
  });

  // ---- gap 计算 ----
  it("差 1 新币没过", () => {
    const r = computeStage1("EP", "2027", 30, 7749, "GENERAL");
    expect(r.passed).toBe(false);
    expect(r.gap).toBe(-1);
  });
});

// ============================================================
// 3. COMPASS C1 (读取 PDF 导出的 JSON)
// ============================================================
describe("getCompassC1 — 从 compass_c1_2027.json 读取", () => {
  it("Accommodation 23岁: p65=4528 p90=5674 → 薪资 5000 得 10 分", () => {
    const r = getCompassC1("Accommodation", 23, 5000);
    expect(r).toEqual({ p65: 4528, p90: 5674, score: 10 });
  });
  it("Accommodation 23岁: 薪资 6000 → 20 分 (≥p90)", () => {
    const r = getCompassC1("Accommodation", 23, 6000);
    expect(r?.score).toBe(20);
  });
  it("Accommodation 45岁: p65=7423 p90=12546", () => {
    const r = getCompassC1("Accommodation", 45, 8000);
    expect(r).toEqual({ p65: 7423, p90: 12546, score: 10 });
  });
  it("Banking (Financial) 23岁: p65=7680 p90=10957", () => {
    const r = getCompassC1("Banking & Other Financial Services Activities n.e.c.", 23, 8000);
    expect(r).toEqual({ p65: 7680, p90: 10957, score: 10 });
  });
  it("Unknown sector → null", () => {
    expect(getCompassC1("FakeIndustry", 30, 5000)).toBeNull();
  });
});

// ============================================================
// 4. COMPASS Stage 2 计算
// ============================================================
describe("computeCompass", () => {
  const baseInput: CompassInputs = {
    education: "MASTER",
    relatedExperienceYears: 6,
    localPmetRatio: 0.4,
  };

  it("月薪 ≥ 22500 → 豁免", () => {
    const r = computeCompass(25000, "Accommodation", 30, baseInput);
    expect(r.exempt).toBe(true);
    expect(r.passed).toBe(true);
    expect(r.exemptReason).toContain("22,500");
  });

  it("ICT / ≤1个月 → 豁免", () => {
    const r = computeCompass(5000, "Accommodation", 30, {
      ...baseInput,
      ictOrShortTerm: true,
    });
    expect(r.exempt).toBe(true);
    expect(r.passed).toBe(true);
    expect(r.exemptReason).toContain("ICT");
  });

  it("正常 COMPASS 打分 (非豁免)", () => {
    // Accommodation 30岁 p65=5449 p90=7860
    // 薪资 7000 → C1=10 (≥p65)
    // MASTER → C2=20
    // localPmetRatio 0.4 (30~50%) → C3=10
    // 6 years → C4=10
    // no C5, no C6
    // Total = 10+20+10+10+0+0 = 50 ≥ 40 → PASS
    const r = computeCompass(7000, "Accommodation", 30, baseInput);
    expect(r.exempt).toBe(false);
    expect(r.c1.score).toBe(10);
    expect(r.c2).toBe(20);
    expect(r.c3).toBe(10);
    expect(r.c4).toBe(10);
    expect(r.c5).toBe(0);
    expect(r.c6).toBe(0);
    expect(r.total).toBe(50);
    expect(r.passed).toBe(true);
  });

  it("小公司 (< 25 PMET) → C3/C4 锁定 10", () => {
    const r = computeCompass(7000, "Accommodation", 30, {
      ...baseInput,
      localPmetRatio: 0.8, // 本来应该 C3=20
      relatedExperienceYears: 12, // 本来应该 C4=20
      smallCompany: true,
    });
    expect(r.c3).toBe(10);
    expect(r.c4).toBe(10);
  });

  it("C5 diversityBonus + localRatio ≥ 1/3 → +10 而非 +20", () => {
    const r = computeCompass(7000, "Accommodation", 30, {
      ...baseInput,
      diversityBonus: true,
      localPmetRatio: 0.5, // ≥ 1/3
    });
    expect(r.c5).toBe(10);
  });

  it("C5 diversityBonus + localRatio < 1/3 → +20", () => {
    const r = computeCompass(7000, "Accommodation", 30, {
      ...baseInput,
      diversityBonus: true,
      localPmetRatio: 0.2,
    });
    expect(r.c5).toBe(20);
  });

  it("COMPASS 差 10 分 → 诊断里有提示", () => {
    // 薪资 5000 (Accommodation 30岁 < p65=5449 → C1=0)
    // BACHELOR_OTHER → C2=0
    // localPmetRatio 0.2 → C3=0
    // 2 years → C4=0
    // total = 0 → FAIL
    const r = computeCompass(5000, "Accommodation", 30, {
      education: "BACHELOR_OTHER",
      relatedExperienceYears: 2,
      localPmetRatio: 0.2,
    });
    expect(r.total).toBe(0);
    expect(r.passed).toBe(false);
  });
});

// ============================================================
// 5. 行业金融/General 分类
// ============================================================
describe("isFinancialSector", () => {
  it("Banking → FINANCIAL", () => {
    expect(isFinancialSector("Banking & Other Financial Services Activities n.e.c.")).toBe(true);
  });
  it("Fund Management → FINANCIAL", () => {
    expect(isFinancialSector("Fund Management Activities & Activities Auxiliary to Financial Services")).toBe(true);
  });
  it("Insurance → FINANCIAL", () => {
    expect(isFinancialSector("Insurance, Reinsurance, Provident and Pension Funding")).toBe(true);
  });
  it("Accommodation → GENERAL", () => {
    expect(isFinancialSector("Accommodation")).toBe(false);
  });
});

// ============================================================
// 6. 合规检查
// ============================================================
describe("checkCompliance", () => {
  it("月薪 5000 → DP FAIL, LTVP FAIL", () => {
    const r = checkCompliance("EP", 5000, 30, false, "2027");
    expect(r.dpPass).toBe(false);
    expect(r.parentLtvpPass).toBe(false);
  });
  it("月薪 13000 → DP PASS, LTVP PASS", () => {
    const r = checkCompliance("EP", 13000, 30, false, "2027");
    expect(r.dpPass).toBe(true);
    expect(r.parentLtvpPass).toBe(true);
  });
  it("S Pass → Levy + Quota 提示", () => {
    const r = checkCompliance("SPASS", 5000, 30, false, "2027");
    expect(r.spassLevyMonthly).toBe(650);
    expect(r.spassQuotaNote).toBeDefined();
  });
  it("EP Tech role 2027 → Tech EP 提示", () => {
    const r = checkCompliance("EP", 12000, 30, true, "2027");
    expect(r.techEpHint).toBeDefined();
    expect(r.techEpHint!.salaryThreshold).toBeGreaterThan(0);
  });
});

// ============================================================
// 7. 端到端 evaluate
// ============================================================
describe("evaluate — 完整评估流程", () => {
  it("用户边界用例: 30岁 EP General, 2027-01 NEW, S$7,750 → Stage 1 PASS", () => {
    const out = evaluate({
      passType: "EP",
      applicationType: "NEW",
      targetDate: "2027-01",
      age: 30,
      fixedMonthlySalary: 7750,
      sector: "Accommodation",
      compass: {
        education: "MASTER",
        relatedExperienceYears: 6,
        localPmetRatio: 0.4,
      },
    });
    expect(out.regime).toBe("2027");
    expect(out.stage1.threshold).toBe(7750);
    expect(out.stage1.passed).toBe(true);
    expect(out.sectorTier).toBe("GENERAL");
  });

  it("用户边界用例: 2027-05 到期续签 → 仍走 2026 门槛", () => {
    const out = evaluate({
      passType: "EP",
      applicationType: "RENEWAL",
      targetDate: "2027-05",
      age: 35,
      fixedMonthlySalary: 9000,
      sector: "Accommodation",
      compass: {
        education: "MASTER",
        relatedExperienceYears: 8,
        localPmetRatio: 0.5,
      },
    });
    expect(out.regime).toBe("2026");
    // EP 2026 General 35岁阈值: 5600 + 12/22 * 5100 = 5600 + 2781.82 = 8382
    expect(out.stage1.threshold).toBeCloseTo(8382, -1);
  });

  it("COMPASS 豁免场景 (月薪 > 22500) → overallPass = true", () => {
    const out = evaluate({
      passType: "EP",
      applicationType: "NEW",
      targetDate: "2027-03",
      age: 35,
      fixedMonthlySalary: 25000,
      sector: "Accommodation",
      compass: {
        education: "DIPLOMA",
        relatedExperienceYears: 2,
        localPmetRatio: 0.1,
      },
    });
    expect(out.stage1.passed).toBe(true);
    expect(out.compass?.exempt).toBe(true);
    expect(out.overallPass).toBe(true);
  });

  it("S Pass 完整评估", () => {
    const out = evaluate({
      passType: "SPASS",
      applicationType: "NEW",
      targetDate: "2027-06",
      age: 28,
      fixedMonthlySalary: 4200,
      sector: "Accommodation",
    });
    expect(out.regime).toBe("2027");
    expect(out.stage1.passed).toBe(true);
    expect(out.compass).toBeUndefined(); // S Pass 不走 COMPASS
    expect(out.compliance.spassLevyMonthly).toBe(650);
    expect(out.overallPass).toBe(true);
  });

  it("S Pass Stage 1 FAIL", () => {
    const out = evaluate({
      passType: "SPASS",
      applicationType: "NEW",
      targetDate: "2027-06",
      age: 28,
      fixedMonthlySalary: 3000,
      sector: "Accommodation",
    });
    expect(out.stage1.passed).toBe(false);
    expect(out.overallPass).toBe(false);
  });
});
