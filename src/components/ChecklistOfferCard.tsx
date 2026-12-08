"use client";

import { useState } from "react";
import { Check, ExternalLink, Eye, X } from "lucide-react";
import clsx from "clsx";
import { product } from "@/data/product";
import { dict, t, type Lang } from "@/data/i18n";

type Props = {
  isEligible: boolean;
  passType: "EP" | "SPASS";
  lang: Lang;
};

export default function ChecklistOfferCard({ isEligible, passType, lang }: Props) {
  const [open, setOpen] = useState(false);

  const headline = isEligible
    ? t("prodOfferEligible", lang)
    : t("prodOfferNotEligible", lang);

  function handleBuy() {
    // Analytics hook — replace with real GA/Plausible/GTM
    if (typeof window !== "undefined") {
      console.log("[offer-card] purchase_click", {
        isEligible,
        passType,
        location: "right-panel-checklist",
      });
      (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.(
        "event",
        "purchase_click",
        { product_id: product.id, is_eligible: isEligible, pass_type: passType },
      );
    }
    if (product.gumroadOverlay) {
      // Gumroad product page — opens as popup; replace with real Gumroad embed URL later
      window.open(product.CHECKOUT_URL, "_blank", "noopener,noreferrer");
    } else {
      window.open(product.CHECKOUT_URL, "_blank", "noopener,noreferrer");
    }
  }

  return (
    <>
      <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-white p-5 shadow-sm">
        <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-amber-700">
          {t("prodDigitalGuide", lang)}
        </div>
        <h3 className="text-base font-semibold leading-snug text-zinc-900">
          {headline}
        </h3>
        <p className="mt-0.5 text-xs text-zinc-600">
          {lang === "zh"
            ? `覆盖 ${product.items.length} 大模块 · 40+ 坑位标注 · 实时更新到 2027 年底。`
            : `${product.items.length} modules · 40+ pitfalls · updated through 2027.`}
        </p>

        {/* Price */}
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-3xl font-bold text-amber-700">
            {product.price} <span className="text-sm">USD</span>
          </span>
          <span className="text-sm text-zinc-400 line-through">
            {product.wasPrice} USD
          </span>
          <span className="rounded-full bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold text-rose-700">
            -{Math.round((1 - product.price / product.wasPrice) * 100)}%
          </span>
        </div>

        {/* Instant badge */}
        <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-700">
          ⚡ {t("prodInstantBadge", lang)}
        </div>

        {/* 6 item bullets */}
        <ul className="mt-3 space-y-1.5">
          {product.items.map((it, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-zinc-700">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
              <span>
                {lang === "zh" ? it.titleZh : it.titleEn}
              </span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <button
            onClick={() => setOpen(true)}
            className="inline-flex items-center justify-center gap-1.5 rounded-md border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
          >
            <Eye className="h-3.5 w-3.5" /> {t("prodPreviewBtn", lang)}
          </button>
          <button
            onClick={handleBuy}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-amber-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700"
          >
            {t("prodBuyBtn", lang)} <ExternalLink className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Guarantee */}
        <p className="mt-3 text-center text-[11px] text-zinc-500">
          {t("prodGuarantee", lang)}
        </p>
      </div>

      {/* Preview Modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 backdrop-blur-sm sm:items-center"
          onClick={() => setOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-zinc-900">
                {lang === "zh"
                  ? "清单目录预览 + myMOM 填表红框示范"
                  : "Checklist Preview + myMOM Red-box Example"}
              </h3>
              <button
                onClick={() => setOpen(false)}
                className="rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
                aria-label={t("prodCloseModal", lang)}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Table of Contents */}
            <div className="mb-5">
              <div className="mb-2 text-sm font-semibold text-zinc-800">
                {lang === "zh" ? "目录大纲" : "Table of Contents"}
              </div>
              <ol className="list-decimal space-y-1 pl-5 text-xs text-zinc-700">
                {product.items.map((it, i) => (
                  <li key={i}>{lang === "zh" ? it.titleZh : it.titleEn}</li>
                ))}
              </ol>
            </div>

            {/* Red-box example — pure CSS form mock */}
            <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4">
              <div className="mb-2 text-sm font-semibold text-zinc-800">
                {lang === "zh"
                  ? "myMOM EP eService · 红框示范（脱敏模拟）"
                  : "myMOM EP eService · Red-box Example (sanitized mock)"}
              </div>
              <div className="rounded border border-zinc-300 bg-white p-4">
                <div className="mb-3 border-b border-zinc-200 pb-2 text-xs font-medium text-zinc-600">
                  {lang === "zh"
                    ? "Section 3 · Salary Information"
                    : "Section 3 · Salary Information"}
                </div>

                {/* Correct fill */}
                <div className="mb-3">
                  <div className="mb-1 text-[11px] text-zinc-500">
                    {lang === "zh" ? "✅ 正确填法" : "✅ Correct"}
                  </div>
                  <div className="rounded border border-emerald-300 bg-emerald-50 p-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-zinc-600">Fixed Monthly Salary</span>
                      <span className="font-mono font-semibold text-zinc-900">S$8,200</span>
                    </div>
                    <div className="mt-1 text-[10px] text-emerald-700">
                      Base salary only · no 13th month, no AWS, no bonus
                    </div>
                  </div>
                </div>

                {/* Common mistake */}
                <div>
                  <div className="mb-1 text-[11px] text-zinc-500">
                    {lang === "zh" ? "❌ 常见错误" : "❌ Common mistake"}
                  </div>
                  <div className="relative rounded border-2 border-rose-500 bg-rose-50 p-2 text-xs">
                    <div className="absolute -top-2 left-2 rounded bg-rose-500 px-1.5 py-0.5 text-[9px] font-bold uppercase text-white">
                      MOM RED FLAG
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-600">Fixed Monthly Salary</span>
                      <span className="font-mono text-rose-700 line-through">S$9,500</span>
                    </div>
                    <div className="mt-1 text-[10px] text-rose-700">
                      ❌ 包含 13薪 + AWS（浮动部分不算 fixed！MOM 会重算，导致门槛判定失败）
                    </div>
                  </div>
                </div>

                {/* Salary breakdown table */}
                <div className="mt-3 border-t border-zinc-200 pt-2">
                  <div className="mb-1 text-[11px] font-medium text-zinc-600">
                    {lang === "zh" ? "🗂️ 薪资结构拆解 (每月)" : "🗂️ Breakdown (per month)"}
                  </div>
                  <table className="w-full text-[11px]">
                    <tbody className="divide-y divide-zinc-100">
                      <tr>
                        <td className="py-1 text-zinc-600">Basic salary</td>
                        <td className="text-right font-mono">S$8,200</td>
                        <td className="ml-2 text-right text-emerald-600">✅ counts</td>
                      </tr>
                      <tr>
                        <td className="py-1 text-zinc-600">Variable bonus</td>
                        <td className="text-right font-mono">S$800</td>
                        <td className="ml-2 text-right text-rose-600">❌ exclude</td>
                      </tr>
                      <tr>
                        <td className="py-1 text-zinc-600">Meal allowance</td>
                        <td className="text-right font-mono">S$500</td>
                        <td className="ml-2 text-right text-rose-600">❌ exclude</td>
                      </tr>
                      <tr className="font-semibold">
                        <td className="py-1 text-zinc-800">Total submitted</td>
                        <td className="text-right font-mono text-zinc-900">
                          S$8,200
                        </td>
                        <td></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="mt-2 text-[10px] text-zinc-500">
                {lang === "zh"
                  ? "* 完整示范 + 20+ 字段正确/错误对照在购买清单内。"
                  : "* Full annotated form + 20+ field do/don't in the checklist."}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
