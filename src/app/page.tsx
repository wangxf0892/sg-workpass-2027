"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Calendar,
  Copy,
  Check,
  BadgeCheck,
  TrendingUp,
  Info,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Table2,
  MessageSquare,
  ShieldAlert,
  Link2,
  Building2,
  ArrowRightLeft,
  FileCheck2,
} from "lucide-react";
import clsx from "clsx";

import {
  evaluate,
  resolveRegime,
  computeStage1,
  type CompassInputs,
} from "@/lib/calculator";
import {
  EP_THRESHOLDS,
  SPASS_THRESHOLDS,
  COMPLIANCE,
  AGE_MIN,
  AGE_MAX,
  type Regime,
  type SectorTier,
} from "@/data/thresholds";
import compassData from "@/data/compass_c1_2027.json";
import { dict, t, sectorNames, type Lang } from "@/data/i18n";
import { faq } from "@/data/faq";
import { affiliates } from "@/data/affiliates";
import ChecklistOfferCard from "@/components/ChecklistOfferCard";
import StickyOfferBar from "@/components/StickyOfferBar";

// ------- 工具 -------
const fmt = (n: number) => n.toLocaleString("en-US");

const MOM_EP_URL = "https://www.mom.gov.sg/passes-and-permits/employment-pass";
const MOM_SPASS_URL = "https://www.mom.gov.sg/passes-and-permits/s-pass";

type AppInput = {
  passType: "EP" | "SPASS";
  applicationType: "NEW" | "RENEWAL";
  targetDate: string;
  age: number;
  fixedMonthlySalary: number;
  sector: string;
  compass: CompassInputs;
};

const DEFAULT_INPUT: AppInput = {
  passType: "EP",
  applicationType: "NEW",
  targetDate: "2027-01",
  age: 30,
  fixedMonthlySalary: 8000,
  sector: "Accommodation",
  compass: {
    education: "BACHELOR_HIGH",
    relatedExperienceYears: 5,
    localPmetRatio: 0.35,
  },
};

// 月份下拉 (2025-01 ~ 2029-12)
function buildMonthOptions() {
  const out: string[] = [];
  for (let y = 2025; y <= 2029; y++) {
    for (let m = 1; m <= 12; m++) {
      out.push(`${y}-${String(m).padStart(2, "0")}`);
    }
  }
  return out;
}
const MONTH_OPTIONS = buildMonthOptions();

// 行业列表
const SECTOR_LIST = Object.keys(compassData as Record<string, unknown>);

// 学历选项
const EDU_OPTIONS: { value: CompassInputs["education"]; en: string; zh: string }[] = [
  { value: "PHD", en: "PhD / Post-grad", zh: "博士 / 博士后" },
  { value: "MASTER", en: "Master's", zh: "硕士" },
  { value: "BACHELOR_HIGH", en: "Bachelor's (top-tier)", zh: "本科（知名院校）" },
  { value: "BACHELOR_OTHER", en: "Bachelor's", zh: "本科" },
  { value: "DIPLOMA", en: "Diploma / Polytechnic", zh: "大专 / 理工学院" },
  { value: "OTHER", en: "Other", zh: "其他" },
];

// ------- 主组件 -------
export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [input, setInput] = useState<AppInput>(DEFAULT_INPUT);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"ep" | "spass">("ep");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const output = useMemo(() => evaluate(input), [input]);

  // ---- Thresholds table data for BOTH regimes + both tiers ----
  const thresholdTable = useMemo(() => {
    const lerp = (start: number, end: number, age: number) => {
      const t = Math.max(0, Math.min(1, (Math.max(AGE_MIN, Math.min(AGE_MAX, age)) - AGE_MIN) / (AGE_MAX - AGE_MIN)));
      return Math.round(start + (end - start) * t);
    };
    const rows: {
      age: number;
      ep26g: number; ep26f: number; ep27g: number; ep27f: number;
      sp26g: number; sp26f: number; sp27g: number; sp27f: number;
    }[] = [];
    for (let a = AGE_MIN; a <= AGE_MAX; a++) {
      rows.push({
        age: a,
        ep26g: lerp(EP_THRESHOLDS["2026"].GENERAL.age23, EP_THRESHOLDS["2026"].GENERAL.age45, a),
        ep26f: lerp(EP_THRESHOLDS["2026"].FINANCIAL.age23, EP_THRESHOLDS["2026"].FINANCIAL.age45, a),
        ep27g: lerp(EP_THRESHOLDS["2027"].GENERAL.age23, EP_THRESHOLDS["2027"].GENERAL.age45, a),
        ep27f: lerp(EP_THRESHOLDS["2027"].FINANCIAL.age23, EP_THRESHOLDS["2027"].FINANCIAL.age45, a),
        sp26g: lerp(SPASS_THRESHOLDS["2026"].GENERAL.age23, SPASS_THRESHOLDS["2026"].GENERAL.age45, a),
        sp26f: lerp(SPASS_THRESHOLDS["2026"].FINANCIAL.age23, SPASS_THRESHOLDS["2026"].FINANCIAL.age45, a),
        sp27g: lerp(SPASS_THRESHOLDS["2027"].GENERAL.age23, SPASS_THRESHOLDS["2027"].GENERAL.age45, a),
        sp27f: lerp(SPASS_THRESHOLDS["2027"].FINANCIAL.age23, SPASS_THRESHOLDS["2027"].FINANCIAL.age45, a),
      });
    }
    return rows;
  }, []);

  // 上一规则门槛对比
  const prevRegime: "2026" | "2027" = output.regime === "2027" ? "2026" : "2027";
  const table = input.passType === "EP" ? EP_THRESHOLDS : SPASS_THRESHOLDS;
  const prevAnchor = table[prevRegime][output.sectorTier];
  const a2 = input.age;
  const t2 = Math.max(0, Math.min(1, (Math.max(23, Math.min(45, a2)) - 23) / (45 - 23)));
  const prevThreshold = Math.round(prevAnchor.age23 + (prevAnchor.age45 - prevAnchor.age23) * t2);

  const regimeForDate = useMemo(
    () => resolveRegime(input.passType, input.applicationType, input.targetDate),
    [input.passType, input.applicationType, input.targetDate],
  );

  // 分享链接 (lazy — read window at runtime only)
  function buildShareUrl() {
    const params = new URLSearchParams();
    params.set("pt", input.passType);
    params.set("at", input.applicationType);
    params.set("d", input.targetDate);
    params.set("age", String(input.age));
    params.set("sal", String(input.fixedMonthlySalary));
    params.set("sec", input.sector);
    params.set("edu", input.compass.education);
    params.set("exp", String(input.compass.relatedExperienceYears));
    params.set("loc", String(input.compass.localPmetRatio));
    if (input.compass.smallCompany) params.set("sm", "1");
    if (input.compass.diversityBonus) params.set("db", "1");
    if (input.compass.skillsBonus) params.set("cb", "1");
    if (input.compass.ictOrShortTerm) params.set("ict", "1");
    if (input.compass.techRole) params.set("tech", "1");
    params.set("lang", lang);
    return `${window.location.origin}${window.location.pathname}?${params.toString()}`;
  }

  function copyShare() {
    navigator.clipboard.writeText(buildShareUrl()).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }

  const setCompass = <K extends keyof CompassInputs>(k: K, v: CompassInputs[K]) =>
    setInput((s) => ({ ...s, compass: { ...s.compass, [k]: v } }));

  const showCompass = input.passType === "EP" && input.fixedMonthlySalary < COMPLIANCE.EP_COMPASS_EXEMPT_SALARY;

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      {/* Header / Hero */}
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-lg border border-zinc-200 bg-zinc-50">
              <Calendar className="h-5 w-5 text-zinc-700" />
            </div>
            <div>
              <div className="text-lg font-semibold leading-tight tracking-tight">
                {t("brand", lang)}
              </div>
              <div className="text-xs text-zinc-500">{t("subtitle", lang)}</div>
            </div>
          </div>
          <button
            onClick={() => setLang(lang === "en" ? "zh" : "en")}
            className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700 shadow-sm transition hover:bg-zinc-50"
          >
            {t("switchLang", lang)}
          </button>
        </div>
        <div className="mx-auto max-w-6xl px-4 pb-3 sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800">
            <BadgeCheck className="h-3.5 w-3.5" />
            {t("badge", lang)}
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_420px]">
          {/* ---- LEFT: INPUTS ---- */}
          <section className="space-y-5">
            {/* Pass type tabs */}
            <Card title={t("candidateInfo", lang)}>
              <div className="mb-5 grid grid-cols-2 gap-2 rounded-lg bg-zinc-100 p-1">
                {(["EP", "SPASS"] as const).map((pt) => (
                  <button
                    key={pt}
                    onClick={() => setInput((s) => ({ ...s, passType: pt }))}
                    className={clsx(
                      "rounded-md px-3 py-2 text-sm font-medium transition",
                      input.passType === pt
                        ? "bg-white text-zinc-900 shadow-sm ring-1 ring-zinc-200"
                        : "text-zinc-500 hover:text-zinc-700",
                    )}
                  >
                    {pt === "EP" ? t("ep", lang) : t("spass", lang)}
                  </button>
                ))}
              </div>

              {/* Application type + date */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label={t("applicationType", lang)}>
                  <div className="flex gap-2">
                    {(["NEW", "RENEWAL"] as const).map((at) => (
                      <button
                        key={at}
                        onClick={() => setInput((s) => ({ ...s, applicationType: at }))}
                        className={clsx(
                          "flex-1 rounded-md border px-3 py-2 text-sm font-medium transition",
                          input.applicationType === at
                            ? "border-zinc-900 bg-zinc-900 text-white"
                            : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50",
                        )}
                      >
                        {at === "NEW" ? t("newApplication", lang) : t("renewal", lang)}
                      </button>
                    ))}
                  </div>
                </Field>
                <Field label={t("targetDate", lang)}>
                  <select
                    value={input.targetDate}
                    onChange={(e) => setInput((s) => ({ ...s, targetDate: e.target.value }))}
                    className="w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm focus:border-zinc-400 focus:outline-none focus:ring-0"
                  >
                    {MONTH_OPTIONS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <div
                className={clsx(
                  "mt-4 rounded-md border px-3 py-2 text-sm",
                  regimeForDate === "2027"
                    ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                    : "border-zinc-200 bg-zinc-50 text-zinc-700",
                )}
              >
                <span className="font-medium">{regimeForDate} MOM</span>
                &nbsp;
                {regimeForDate === "2027"
                  ? t("regimeHint2027", lang)
                  : t("regimeHint2026", lang)}
              </div>

              {/* Age + Salary */}
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label={`${t("age", lang)}: ${input.age}`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min={20}
                      max={60}
                      value={input.age}
                      onChange={(e) =>
                        setInput((s) => ({ ...s, age: Number(e.target.value) }))
                      }
                      className="flex-1 accent-zinc-900"
                    />
                    <input
                      type="number"
                      min={20}
                      max={60}
                      value={input.age}
                      onChange={(e) =>
                        setInput((s) => ({
                          ...s,
                          age: Math.max(20, Math.min(60, Number(e.target.value) || 0)),
                        }))
                      }
                      className="w-20 rounded-md border border-zinc-200 px-2 py-1.5 text-center text-sm shadow-sm focus:border-zinc-400 focus:outline-none"
                    />
                  </div>
                </Field>

                <Field label={t("monthlySalary", lang)}>
                  <div className="flex items-stretch gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setInput((s) => ({
                          ...s,
                          fixedMonthlySalary: Math.max(0, s.fixedMonthlySalary - 500),
                        }))
                      }
                      className="rounded-md border border-zinc-200 bg-white px-3 text-lg text-zinc-700 hover:bg-zinc-50"
                    >
                      −
                    </button>
                    <div className="relative flex-1">
                      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-zinc-400">
                        S$
                      </span>
                      <input
                        type="number"
                        value={input.fixedMonthlySalary}
                        onChange={(e) =>
                          setInput((s) => ({
                            ...s,
                            fixedMonthlySalary: Math.max(0, Number(e.target.value) || 0),
                          }))
                        }
                        className="w-full rounded-md border border-zinc-200 bg-white py-2 pl-8 pr-3 text-right text-sm font-medium shadow-sm focus:border-zinc-400 focus:outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setInput((s) => ({
                          ...s,
                          fixedMonthlySalary: s.fixedMonthlySalary + 500,
                        }))
                      }
                      className="rounded-md border border-zinc-200 bg-white px-3 text-lg text-zinc-700 hover:bg-zinc-50"
                    >
                      +
                    </button>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {[4000, 6000, 8000, 10000, 15000, 22500].map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() =>
                          setInput((s) => ({ ...s, fixedMonthlySalary: q }))
                        }
                        className="rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 text-xs text-zinc-600 hover:bg-zinc-50"
                      >
                        {q >= 1000 ? `${q / 1000}k` : q}
                      </button>
                    ))}
                  </div>
                </Field>
              </div>

              {/* Sector */}
              <div className="mt-4">
                <Field label={t("sector", lang)}>
                  <select
                    value={input.sector}
                    onChange={(e) => setInput((s) => ({ ...s, sector: e.target.value }))}
                    className="w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm focus:border-zinc-400 focus:outline-none"
                  >
                    {SECTOR_LIST.map((s) => {
                      const label = sectorNames[s]?.[lang] ?? s;
                      return <option key={s} value={s}>{label}</option>;
                    })}
                  </select>
                  <div className="mt-1.5">
                    <span
                      className={clsx(
                        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
                        output.sectorTier === "FINANCIAL"
                          ? "bg-indigo-50 text-indigo-700"
                          : "bg-zinc-100 text-zinc-600",
                      )}
                    >
                      {output.sectorTier === "FINANCIAL"
                        ? t("financialSectorTag", lang)
                        : t("generalSectorTag", lang)}
                    </span>
                  </div>
                </Field>
              </div>
            </Card>

            {/* COMPASS card (EP only, salary < 22500) */}
            {showCompass && (
              <Card title={t("compassExpand", lang)} accent="indigo">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label={t("education", lang)}>
                    <select
                      value={input.compass.education}
                      onChange={(e) =>
                        setCompass(
                          "education",
                          e.target.value as CompassInputs["education"],
                        )
                      }
                      className="w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-zinc-400 focus:outline-none"
                    >
                      {EDU_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>
                          {lang === "zh" ? o.zh : o.en}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label={`${t("localRatio", lang)}: ${Math.round(input.compass.localPmetRatio * 100)}%`}>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={Math.round(input.compass.localPmetRatio * 100)}
                      onChange={(e) =>
                        setCompass("localPmetRatio", Number(e.target.value) / 100)
                      }
                      className="w-full accent-indigo-600"
                    />
                    <Tip>{t("localRatioTip", lang)}</Tip>
                  </Field>

                  <Field label={`${t("expYears", lang)}: ${input.compass.relatedExperienceYears}`}>
                    <input
                      type="range"
                      min={0}
                      max={15}
                      value={input.compass.relatedExperienceYears}
                      onChange={(e) =>
                        setCompass("relatedExperienceYears", Number(e.target.value))
                      }
                      className="w-full accent-indigo-600"
                    />
                    <Tip>{t("expYearsTip", lang)}</Tip>
                  </Field>

                  <div className="space-y-3 sm:col-span-1">
                    <Toggle
                      checked={!!input.compass.smallCompany}
                      onChange={(v) => setCompass("smallCompany", v)}
                      label={t("smallCompany", lang)}
                      hint={t("smallCompanyTip", lang)}
                    />
                    <Toggle
                      checked={!!input.compass.diversityBonus}
                      onChange={(v) => setCompass("diversityBonus", v)}
                      label={t("diversityBonus", lang)}
                      hint={t("diversityBonusTip", lang)}
                    />
                    <Toggle
                      checked={!!input.compass.skillsBonus}
                      onChange={(v) => setCompass("skillsBonus", v)}
                      label={t("skillsBonus", lang)}
                      hint={t("skillsBonusTip", lang)}
                    />
                    <Toggle
                      checked={!!input.compass.ictOrShortTerm}
                      onChange={(v) => setCompass("ictOrShortTerm", v)}
                      label={t("ictOrShortTerm", lang)}
                      hint={t("ictOrShortTermTip", lang)}
                    />
                    <Toggle
                      checked={!!input.compass.techRole}
                      onChange={(v) => setCompass("techRole", v)}
                      label={t("techRole", lang)}
                      hint={null}
                    />
                  </div>
                </div>
              </Card>
            )}
          </section>

          {/* ---- RIGHT: RESULTS (sticky on lg+) ---- */}
          <aside className="lg:sticky lg:top-6 lg:self-start">
            <div className="space-y-4">
              {/* Overall verdict */}
              <VerdictCard output={output} lang={lang} />

              {/* Stage 1 visual */}
              <Card title={t("stage1Title", lang)}>
                <Stage1Bar
                  salary={input.fixedMonthlySalary}
                  threshold={output.stage1.threshold}
                  prevThreshold={prevThreshold}
                  regime={output.regime}
                  prevRegime={prevRegime}
                  lang={lang}
                />
                <div className="mt-3 flex items-center justify-between text-xs text-zinc-500">
                  <div>
                    <TrendingUp className="mr-1 inline h-3 w-3" />
                    {output.stage1.passed ? t("gapAhead", lang) : t("gapBehind", lang)}
                    : <span className="font-mono text-zinc-800">S${fmt(Math.abs(output.stage1.gap))}</span>
                  </div>
                  <div className="text-zinc-600">
                    {output.regime === "2027" ? "2027" : "2026"} vs {prevRegime}:{" "}
                    <span className="font-mono">S${fmt(Math.abs(output.stage1.threshold - prevThreshold))}</span>
                  </div>
                </div>
              </Card>

              {/* COMPASS (EP only) */}
              {output.compass && <CompassCard compass={output.compass} lang={lang} />}

              {/* HR / Compliance */}
              <Card title={t("hrCards", lang)}>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <MiniResult
                    title={t("dpTitle", lang)}
                    ok={output.compliance.dpPass}
                    okText={t("dpPass", lang)}
                    badText={t("dpFail", lang)}
                    lang={lang}
                  />
                  <MiniResult
                    title={t("ltvpTitle", lang)}
                    ok={output.compliance.parentLtvpPass}
                    okText={t("ltvpPass", lang)}
                    badText={t("ltvpFail", lang)}
                    lang={lang}
                  />
                </div>
                {input.passType === "SPASS" && (
                  <div className="mt-3 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                    {t("spassLevy", lang)}
                  </div>
                )}
                {output.compliance.techEpHint && (
                  <div className="mt-3 rounded-md border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs text-indigo-900">
                    <ExternalLink className="mr-1 inline h-3 w-3" />
                    {output.compliance.techEpHint.note}
                  </div>
                )}

                {/* Shareable URL */}
                <div className="mt-4 border-t border-zinc-100 pt-3">
                  <button
                    onClick={copyShare}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-zinc-900 px-3 py-2 text-sm font-medium text-white transition hover:bg-zinc-800"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" />
                        {t("shareCopied", lang)}
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        {t("shareResult", lang)}
                      </>
                    )}
                  </button>
                </div>
              </Card>

              {/* === Digital product offer — RIGHT below your result === */}
              <ChecklistOfferCard
                isEligible={output.overallPass}
                passType={input.passType}
                lang={lang}
              />
            </div>
          </aside>
        </div>

        {/* ========= 下半部分: 门槛对照表 + FAQ + 联盟 + 合规声明 ========= */}
        <section className="mt-10 space-y-8">
          {/* 门槛对照表 */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <Table2 className="h-5 w-5 text-zinc-700" />
              <h2 className="text-base font-semibold text-zinc-900">{t("tableTitle", lang)}</h2>
            </div>

            <div className="mb-3 inline-flex rounded-md bg-zinc-100 p-1">
              <button
                onClick={() => setActiveTab("ep")}
                className={clsx(
                  "rounded px-3 py-1.5 text-sm font-medium transition",
                  activeTab === "ep"
                    ? "bg-white text-zinc-900 shadow-sm ring-1 ring-zinc-200"
                    : "text-zinc-500 hover:text-zinc-700",
                )}
              >
                Employment Pass (EP)
              </button>
              <button
                onClick={() => setActiveTab("spass")}
                className={clsx(
                  "rounded px-3 py-1.5 text-sm font-medium transition",
                  activeTab === "spass"
                    ? "bg-white text-zinc-900 shadow-sm ring-1 ring-zinc-200"
                    : "text-zinc-500 hover:text-zinc-700",
                )}
              >
                S Pass
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-zinc-200 text-xs font-medium text-zinc-600">
                    <th className="sticky left-0 bg-white px-3 py-2 text-left">{t("tableHeadAge", lang)}</th>
                    <th className="px-3 py-2 text-center" colSpan={2}>2026 {t("tableHeadRegimeGenShort", lang)}</th>
                    <th className="px-3 py-2 text-center" colSpan={2}>2026 {t("tableHeadRegimeFinShort", lang)}</th>
                    <th className="px-3 py-2 text-center" colSpan={2}>2027 {t("tableHeadRegimeGenShort", lang)}</th>
                    <th className="px-3 py-2 text-center" colSpan={2}>2027 {t("tableHeadRegimeFinShort", lang)}</th>
                  </tr>
                  <tr className="border-b border-zinc-100 text-[11px] text-zinc-500">
                    <th className="px-3 py-1"></th>
                    <th className="px-2 py-1 text-right">S$</th>
                    <th className="px-2 py-1 text-right">Δ%</th>
                    <th className="px-2 py-1 text-right">S$</th>
                    <th className="px-2 py-1 text-right">Δ%</th>
                    <th className="px-2 py-1 text-right">S$</th>
                    <th className="px-2 py-1 text-right">Δ%</th>
                    <th className="px-2 py-1 text-right">S$</th>
                    <th className="px-2 py-1 text-right">Δ%</th>
                  </tr>
                </thead>
                <tbody>
                  {thresholdTable.map((r) => {
                    const a = activeTab === "ep" ? r.ep27g : r.sp27g;
                    const b = activeTab === "ep" ? r.ep26g : r.sp26g;
                    const pct = b === 0 ? 0 : ((a - b) / b) * 100;
                    return (
                      <tr key={r.age} className="border-b border-zinc-100 hover:bg-zinc-50">
                        <td className="sticky left-0 bg-white px-3 py-2 font-medium text-zinc-800">
                          {r.age}
                        </td>
                        <td className="px-2 py-2 text-right font-mono text-zinc-900">
                          S${fmt(activeTab === "ep" ? r.ep26g : r.sp26g)}
                        </td>
                        <td className="px-2 py-2 text-right font-mono text-emerald-600">—</td>
                        <td className="px-2 py-2 text-right font-mono text-zinc-900">
                          S${fmt(activeTab === "ep" ? r.ep26f : r.sp26f)}
                        </td>
                        <td className="px-2 py-2 text-right font-mono text-emerald-600">—</td>
                        <td className="px-2 py-2 text-right font-mono font-semibold text-emerald-700">
                          S${fmt(activeTab === "ep" ? r.ep27g : r.sp27g)}
                        </td>
                        <td className="px-2 py-2 text-right font-mono text-emerald-600">
                          +{pct.toFixed(1)}%
                        </td>
                        <td className="px-2 py-2 text-right font-mono font-semibold text-emerald-700">
                          S${fmt(activeTab === "ep" ? r.ep27f : r.sp27f)}
                        </td>
                        <td className="px-2 py-2 text-right font-mono text-emerald-600">
                          +{pct.toFixed(1)}%
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-[11px] text-zinc-500">{t("tableNote", lang)}</p>
          </div>

          {/* FAQ */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-zinc-700" />
              <h2 className="text-base font-semibold text-zinc-900">{t("faqTitle", lang)}</h2>
            </div>
            <div className="divide-y divide-zinc-100">
              {faq.map((item, i) => {
                const open = openFaq === i;
                return (
                  <div key={i}>
                    <button
                      onClick={() => setOpenFaq(open ? null : i)}
                      className="flex w-full items-start justify-between gap-2 py-3 text-left"
                    >
                      <span className="text-sm font-medium text-zinc-900">
                        {lang === "en" ? item.qEn : item.qZh}
                      </span>
                      {open ? (
                        <ChevronUp className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
                      ) : (
                        <ChevronDown className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
                      )}
                    </button>
                    {open && (
                      <p className="pb-3 pr-6 text-sm leading-relaxed text-zinc-600">
                        {lang === "en" ? item.aEn : item.aZh}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Affiliates */}
          <div>
            <div className="mb-3 flex items-center gap-2">
              <Link2 className="h-5 w-5 text-zinc-700" />
              <h2 className="text-base font-semibold text-zinc-900">{t("affiliatesTitle", lang)}</h2>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {affiliates.map((card) => (
                <a
                  key={card.id}
                  href={card.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:border-zinc-300 hover:shadow-md"
                >
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-zinc-100 text-zinc-700">
                    {card.id === "eor" && <Building2 className="h-5 w-5" />}
                    {card.id === "remit" && <ArrowRightLeft className="h-5 w-5" />}
                    {card.id === "immigration" && <FileCheck2 className="h-5 w-5" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-zinc-900 group-hover:text-zinc-700">
                        {lang === "en" ? card.labelEn : card.labelZh}
                      </span>
                      {card.badge && (
                        <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-800">
                          {lang === "en" ? "Sponsored" : "赞助"}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-zinc-500">
                      {lang === "en" ? card.descEn : card.descZh}
                    </p>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-zinc-400 group-hover:text-zinc-600" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Mobile sticky bottom bar */}
        <StickyOfferBar lang={lang} />

        {/* Compliance footer + JSON-LD */}
        <footer className="mt-10 border-t border-zinc-200 pt-6">
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div className="text-sm leading-relaxed text-amber-900">
                <div className="font-semibold text-amber-900">{t("complianceTitle", lang)}</div>
                <p className="mt-1">{t("complianceBody", lang)}</p>
                <p className="mt-1">{t("complianceBody2", lang)}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <a
                    href={MOM_EP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-amber-300 bg-white px-3 py-1.5 text-xs font-medium text-amber-900 hover:bg-amber-100"
                  >
                    <ExternalLink className="h-3 w-3" />
                    {t("momEpLink", lang)}
                  </a>
                  <a
                    href={MOM_SPASS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-amber-300 bg-white px-3 py-1.5 text-xs font-medium text-amber-900 hover:bg-amber-100"
                  >
                    <ExternalLink className="h-3 w-3" />
                    {t("momSpassLink", lang)}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-col items-center gap-2 text-center text-xs text-zinc-400 sm:flex-row sm:justify-center sm:gap-4">
            <span>{t("copyright", lang)}</span>
            <span className="hidden sm:inline">·</span>
            <Link href="/privacy" className="hover:text-zinc-600">
              {lang === "en" ? "Privacy Policy" : "隐私政策"}
            </Link>
            <Link href="/terms" className="hover:text-zinc-600">
              {lang === "en" ? "Terms of Service" : "服务条款"}
            </Link>
            <span className="hidden sm:inline">·</span>
            <a
              href="mailto:support@sg.wangdadi.xyz"
              className="hover:text-zinc-600"
            >
              {lang === "en" ? "support@sg.wangdadi.xyz" : "客服: support@sg.wangdadi.xyz"}
            </a>
          </div>
        </footer>

        {/* FAQ JSON-LD — matches current UI language */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faq.map((item) => ({
                "@type": "Question",
                name: lang === "en" ? item.qEn : item.qZh,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: lang === "en" ? item.aEn : item.aZh,
                },
              })),
            }),
          }}
        />
      </main>
    </div>
  );
}

// ============ 子组件 ============

function Card({
  title,
  children,
  accent,
}: {
  title?: string;
  children: React.ReactNode;
  accent?: "indigo";
}) {
  return (
    <div
      className={clsx(
        "rounded-xl border bg-white p-5 shadow-sm",
        accent === "indigo" ? "border-indigo-200" : "border-zinc-200",
      )}
    >
      {title && (
        <h2
          className={clsx(
            "mb-4 text-sm font-semibold tracking-wide",
            accent === "indigo" ? "text-indigo-900" : "text-zinc-900",
          )}
        >
          {title}
        </h2>
      )}
      {children}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-zinc-600">{label}</span>
      {children}
    </label>
  );
}

function Tip({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-1 flex items-start gap-1 text-[11px] leading-snug text-zinc-500">
      <Info className="mt-0.5 h-3 w-3 shrink-0" />
      <span>{children}</span>
    </p>
  );
}

function Toggle({
  checked,
  onChange,
  label,
  hint,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  hint: string | null;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-2">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 rounded border-zinc-300 accent-indigo-600"
      />
      <span className="text-sm">
        <span className="font-medium text-zinc-800">{label}</span>
        {hint && <span className="ml-1.5 text-[11px] text-zinc-500">· {hint}</span>}
      </span>
    </label>
  );
}

function VerdictCard({
  output,
  lang,
}: {
  output: ReturnType<typeof evaluate>;
  lang: Lang;
}) {
  const ok = output.overallPass;
  return (
    <div
      className={clsx(
        "rounded-xl border p-5 shadow-sm",
        ok
          ? "border-emerald-300 bg-gradient-to-br from-emerald-50 to-white"
          : "border-rose-300 bg-gradient-to-br from-rose-50 to-white",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs font-medium uppercase tracking-wider text-zinc-500">
            {t("resultsTitle", lang)}
          </div>
          <div
            className={clsx(
              "mt-1 text-2xl font-bold leading-tight",
              ok ? "text-emerald-700" : "text-rose-700",
            )}
          >
            {ok ? t("eligible", lang) : t("notEligible", lang)}
          </div>
          <div className="mt-1 text-xs text-zinc-600">
            {t("stage1Title", lang)}: <b>{output.stage1.passed ? t("passed", lang) : t("failed", lang)}</b>
            {output.compass && (
              <>
                {" · "}
                COMPASS:{" "}
                <b>
                  {output.compass.exempt
                    ? t("compassExemptBadge", lang)
                    : `${output.compass.total}/40 ${output.compass.passed ? t("passed", lang) : t("failed", lang)}`}
                </b>
              </>
            )}
          </div>
        </div>
        <div
          className={clsx(
            "grid h-14 w-14 place-items-center rounded-full text-xl font-bold",
            ok ? "bg-emerald-500 text-white" : "bg-rose-500 text-white",
          )}
        >
          {ok ? "✓" : "✗"}
        </div>
      </div>
    </div>
  );
}

function Stage1Bar({
  salary,
  threshold,
  prevThreshold,
  regime,
  prevRegime,
  lang,
}: {
  salary: number;
  threshold: number;
  prevThreshold: number;
  regime: "2026" | "2027";
  prevRegime: "2026" | "2027";
  lang: Lang;
}) {
  const max = Math.max(salary, threshold, prevThreshold) * 1.15;
  const pct = (v: number) => Math.min(100, (v / max) * 100);

  return (
    <div>
      {/* Your salary */}
      <div className="mb-2">
        <div className="mb-1 flex justify-between text-xs">
          <span className="font-medium text-zinc-800">{t("stage1YourSalary", lang)}</span>
          <span className="font-mono font-semibold text-zinc-900">S${fmt(salary)}</span>
        </div>
        <div className="h-3 w-full overflow-hidden rounded-full bg-zinc-100">
          <div
            className="h-full rounded-full bg-zinc-900 transition-all"
            style={{ width: `${pct(salary)}%` }}
          />
        </div>
      </div>
      {/* Current threshold */}
      <div className="mb-2">
        <div className="mb-1 flex justify-between text-xs">
          <span className="font-medium text-emerald-700">
            {regime} {t("thresholdCurrent", lang)}
          </span>
          <span className="font-mono text-emerald-800">S${fmt(threshold)}</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all"
            style={{ width: `${pct(threshold)}%` }}
          />
        </div>
      </div>
      {/* Previous threshold */}
      <div>
        <div className="mb-1 flex justify-between text-xs">
          <span className="font-medium text-zinc-500">
            {prevRegime} {t("thresholdCurrent", lang)}
          </span>
          <span className="font-mono text-zinc-600">S${fmt(prevThreshold)}</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100">
          <div
            className="h-full rounded-full bg-zinc-400 transition-all"
            style={{ width: `${pct(prevThreshold)}%` }}
          />
        </div>
      </div>
    </div>
  );
}

function CompassCard({
  compass,
  lang,
}: {
  compass: NonNullable<ReturnType<typeof evaluate>["compass"]>;
  lang: Lang;
}) {
  const maxScore = 20;
  const items: { label: string; score: number; color: string }[] = [
    { label: "C1", score: compass.c1.score, color: "bg-indigo-500" },
    { label: "C2", score: compass.c2, color: "bg-indigo-500" },
    { label: "C3", score: compass.c3, color: "bg-indigo-500" },
    { label: "C4", score: compass.c4, color: "bg-indigo-500" },
    { label: "C5", score: compass.c5, color: "bg-indigo-500" },
    { label: "C6", score: compass.c6, color: "bg-indigo-500" },
  ];
  const needed = Math.max(0, 40 - compass.total);

  return (
    <Card title={t("compassTitle", lang)} accent="indigo">
      {/* Total */}
      <div className="mb-4 rounded-lg border border-indigo-200 bg-indigo-50 p-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-indigo-900">
            {t("compassTotal", lang)}
          </span>
          <span
            className={clsx(
              "text-lg font-bold",
              compass.exempt
                ? "text-indigo-900"
                : compass.passed
                  ? "text-emerald-700"
                  : "text-rose-700",
            )}
          >
            {compass.exempt ? t("compassExemptBadge", lang) : `${compass.total}`}
          </span>
        </div>
        {!compass.exempt && (
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-indigo-100">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all"
              style={{ width: `${Math.min(100, (compass.total / 60) * 100)}%` }}
            />
          </div>
        )}
      </div>

      {!compass.exempt && (
        <>
          {/* 6 items */}
          <div className="grid grid-cols-2 gap-2">
            {items.map((it) => (
              <div
                key={it.label}
                className="flex items-center gap-2 rounded-md border border-zinc-100 bg-white p-2"
              >
                <span className="w-7 text-xs font-bold text-zinc-600">{it.label}</span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-100">
                  <div
                    className={clsx("h-full rounded-full transition-all", it.color)}
                    style={{ width: `${(it.score / maxScore) * 100}%` }}
                  />
                </div>
                <span className="w-8 text-right font-mono text-xs font-semibold text-zinc-800">
                  {it.score}
                </span>
              </div>
            ))}
          </div>

          {/* Diagnosis */}
          {!compass.passed && needed > 0 && (
            <div className="mt-3 rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-900">
              <span className="font-semibold">
                {t("compassShortBy", lang)} {needed} pts
              </span>
              {needed <= 20 && compass.c1.p65 > 0 && (
                <>
                  <br />
                  · {t("compassReachP65Tip", lang)}
                  <span className="font-mono font-semibold">
                    S${fmt(compass.c1.p65)}
                  </span>{" "}
                  (+10, current S${fmt(compass.c1.p65 - 1)})
                  {needed <= 10 && compass.c1.p90 > 0 && (
                    <>
                      <br />· {t("compassReachP90Tip", lang)}
                      <span className="font-mono font-semibold">
                        S${fmt(compass.c1.p90)}
                      </span>
                    </>
                  )}
                </>
              )}
            </div>
          )}
        </>
      )}

      {compass.exempt && (
        <div className="text-xs text-zinc-600">
          {compass.exemptReason}
        </div>
      )}
    </Card>
  );
}

function MiniResult({
  title,
  ok,
  okText,
  badText,
}: {
  title: string;
  ok: boolean;
  okText: string;
  badText: string;
  lang: Lang;
}) {
  return (
    <div
      className={clsx(
        "rounded-md border p-3",
        ok
          ? "border-emerald-200 bg-emerald-50"
          : "border-zinc-200 bg-zinc-50",
      )}
    >
      <div className="text-xs font-medium text-zinc-500">{title}</div>
      <div
        className={clsx(
          "mt-0.5 text-sm font-semibold",
          ok ? "text-emerald-700" : "text-zinc-700",
        )}
      >
        {ok ? okText : badText}
      </div>
    </div>
  );
}
