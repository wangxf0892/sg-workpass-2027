---
alwaysApply: true
---

# Project Rules: SG Work Pass 2027 Calculator

## Tech Stack
- **Framework**: Next.js 16 App Router + React 19
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4 + `@tailwindcss/turbopack`
- **Utilities**: `clsx` + `tailwind-merge` (class merging), `lucide-react` (icons)
- **Package manager**: npm

## Language & UI
- Bilingual UI (English & Simplified Chinese toggle).
- Default **English** for global SEO (`lang="en"` on root layout, localized copy via dict).

## Policy Accuracy (CRITICAL)
- **NEVER invent, hardcode, or approximate** MOM salary thresholds, bonus amounts, or any policy numbers.
- All numeric inputs MUST be read exclusively from:
  - `src/data/thresholds.ts`
  - `src/data/compass_c1_2027.json`
- If a value is missing from those files, stop and ask — do not guess.

## Design Style
- Clean **B2B SaaS / HR Dashboard** aesthetic (Stripe / Linear inspired).
- Crisp borders, high contrast, generous whitespace, subtle hover states.
- Fully **mobile-first / responsive**. No desktop-only layouts.
- Use Tailwind utility classes directly; avoid inline `style=` unless unavoidable.

## Code Discipline
- Prefer server components by default; use `"use client"` only for interactivity (state, effects, browser APIs).
- Keep components small and single-purpose.
- Path alias: `@/*` maps to `src/*`.
- No `any` — use proper TypeScript types (`interface` / `type`).
