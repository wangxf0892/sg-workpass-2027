import type { Metadata } from "next";
import Link from "next/link";
import { Check, ExternalLink, ArrowLeft } from "lucide-react";
import { product } from "@/data/product";

export const metadata: Metadata = {
  title: "2027 EP & S Pass Checklist — Buy Now $9 | SG WorkPass 2027",
  description:
    "40+ pages. Avoid 2027 MOM rejection. Industry tables, myMOM red-box examples, full timeline. Instant PDF + Notion template. $9 · 7-day refund.",
  alternates: { canonical: "/checklist" },
};

// --- Server component — bilingual static landing, no "use client" needed ---

export default function ChecklistLanding() {
  const lang: "en" | "zh" = "en";

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <header className="border-b border-zinc-100 bg-zinc-50">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-zinc-600 hover:text-zinc-900">
            <ArrowLeft className="h-4 w-4" /> Back to Free Calculator
          </Link>
          <div className="text-[11px] text-zinc-500">
            Based on MOM Budget 2026 · Aug 2026 C1 Benchmarks
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-10 sm:py-14">
        {/* Hero */}
        <section className="text-center">
          <div className="mb-2 inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-800">
            ⭐ Digital Guide
          </div>
          <h1 className="mx-auto max-w-2xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            The 2027 Singapore EP & S Pass No-Pitfall Checklist
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-600 sm:text-base">
            Stop guessing. One PDF + Notion template with 6 modules, 40+ pitfalls flagged, and red-box myMOM form examples.
          </p>

          {/* Price */}
          <div className="mt-5 inline-flex items-baseline gap-3">
            <span className="text-4xl font-bold text-amber-700">USD {product.price}</span>
            <span className="text-base text-zinc-400 line-through">USD {product.wasPrice}</span>
            <span className="rounded-full bg-rose-100 px-2 py-0.5 text-xs font-bold text-rose-700">
              -{Math.round((1 - product.price / product.wasPrice) * 100)}%
            </span>
          </div>

          <div className="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
            >
              ← Try the Free Eligibility Calculator first
            </Link>
            <a
              href={product.CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-amber-700"
            >
              Buy Now — ${product.price} <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <p className="mt-3 text-[11px] text-zinc-500">
            {product.guarantee.en}
          </p>
        </section>

        {/* What's inside */}
        <section className="mt-12">
          <h2 className="mb-5 text-xl font-semibold">What's inside (6 modules)</h2>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {product.items.map((it, i) => (
              <li
                key={i}
                className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                    <Check className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-zinc-900">{it.titleEn}</div>
                    <div className="mt-0.5 text-xs text-zinc-600">{it.descEn}</div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Red-box mock preview */}
        <section className="mt-12">
          <h2 className="mb-3 text-xl font-semibold">Red-box Example Preview</h2>
          <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
            <div className="mb-2 text-xs text-zinc-500">myMOM EP eService · Sanitized Mock</div>
            <div className="rounded border border-zinc-300 bg-white p-4">
              <div className="mb-3 border-b border-zinc-200 pb-2 text-xs font-medium text-zinc-600">
                Section 3 · Salary Information
              </div>
              <div className="mb-3">
                <div className="mb-1 text-[11px] text-zinc-500">✅ Correct</div>
                <div className="rounded border border-emerald-300 bg-emerald-50 p-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-zinc-600">Fixed Monthly Salary</span>
                    <span className="font-mono font-semibold">S$8,200</span>
                  </div>
                  <div className="mt-1 text-[10px] text-emerald-700">
                    Base only · no 13th month, no AWS, no bonus
                  </div>
                </div>
              </div>
              <div>
                <div className="mb-1 text-[11px] text-zinc-500">❌ Common mistake</div>
                <div className="relative rounded border-2 border-rose-500 bg-rose-50 p-2 text-xs">
                  <div className="absolute -top-2 left-2 rounded bg-rose-500 px-1.5 py-0.5 text-[9px] font-bold uppercase text-white">
                    MOM RED FLAG
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-600">Fixed Monthly Salary</span>
                    <span className="font-mono text-rose-700 line-through">S$9,500</span>
                  </div>
                  <div className="mt-1 text-[10px] text-rose-700">
                    Includes 13th month + AWS · MOM will recalculate → fail Stage 1
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-2 text-[10px] text-zinc-500">
              * Full annotated form + 20+ do/don't fields in the purchased checklist.
            </p>
          </div>
        </section>

        {/* Buyer FAQ */}
        <section className="mt-12">
          <h2 className="mb-4 text-xl font-semibold">Buyer FAQ</h2>
          <div className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white shadow-sm">
            {product.faq.map((item, i) => (
              <details key={i} className="group p-4">
                <summary className="flex cursor-pointer items-center justify-between gap-3 text-sm font-medium text-zinc-900">
                  {item.qEn}
                  <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-semibold text-zinc-600 group-open:bg-zinc-200">
                    ?
                  </span>
                </summary>
                <p className="mt-2 text-sm text-zinc-600">{item.aEn}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mt-12 rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-white p-6 text-center shadow-sm">
          <h3 className="text-lg font-semibold">Ready to stop guessing?</h3>
          <p className="mt-1 text-xs text-zinc-600">
            Avoid rejections. Instant PDF + Notion template. Updated through 2027.
          </p>
          <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
            >
              ← Try Free First
            </Link>
            <a
              href={product.CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-amber-700"
            >
              Buy Now — ${product.price}
            </a>
          </div>
          <p className="mt-3 text-[11px] text-zinc-500">{product.guarantee.en}</p>
        </section>

        <footer className="mt-10 border-t border-zinc-100 pt-4 text-center text-[11px] text-zinc-400">
          © 2026 sg.wangdadi.xyz · Not a substitute for official MOM assessment.
        </footer>
      </main>
    </div>
  );
}
