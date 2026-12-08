"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import clsx from "clsx";
import Link from "next/link";
import { product } from "@/data/product";
import { t, type Lang } from "@/data/i18n";

type Props = {
  lang: Lang;
};

/**
 * Mobile-only bottom sticky bar.
 * Appears once user scrolls past the fold. Dismissible; choice persisted in localStorage.
 */
export default function StickyOfferBar({ lang }: Props) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const dismissedBefore =
      typeof window !== "undefined" &&
      window.localStorage.getItem("offer-bar-dismissed") === "1";
    setDismissed(!!dismissedBefore);

    function onScroll() {
      if (dismissedBefore) return;
      const scrolled = window.scrollY > 400;
      setVisible(scrolled);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [dismissed]);

  function dismiss() {
    setDismissed(true);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("offer-bar-dismissed", "1");
    }
  }

  if (dismissed || !visible) return null;

  return (
    <div
      className={clsx(
        "fixed bottom-3 left-3 right-3 z-40 rounded-xl border border-amber-300 bg-white p-2 shadow-xl transition",
        "sm:hidden", // mobile only
      )}
    >
      <div className="flex items-center gap-2">
        <div className="flex-1 truncate text-xs font-medium text-zinc-900">
          <span className="mr-1 rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-700">
            ${product.price}
          </span>
          <span className="truncate">{t("prodStickyBar", lang)}</span>
        </div>
        <Link
          href="/checklist"
          className="shrink-0 rounded-md bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-700"
        >
          {lang === "zh" ? "查看 →" : "View →"}
        </Link>
        <button
          onClick={dismiss}
          aria-label={t("prodStickyClose", lang)}
          className="shrink-0 rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
