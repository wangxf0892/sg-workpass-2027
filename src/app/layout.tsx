import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE = "https://sg.wangdadi.xyz";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "SG WorkPass 2027 — MOM Threshold & COMPASS Evaluator",
    template: "%s | SG WorkPass 2027",
  },
  description:
    "Free EP & S Pass 2026/2027 salary threshold and COMPASS calculator. Built on MOM Aug 2026 C1 benchmarks. Real-time Stage 1 age-interpolated threshold vs COMPASS scoring, bilingual UI (English / 中文).",
  keywords: [
    "Singapore EP salary requirement 2027",
    "S Pass salary threshold 2027",
    "MOM COMPASS calculator 2027",
    "Work pass age threshold Singapore",
    "SPASS levy quota",
    "新加坡 EP 2027 薪资门槛",
    "新加坡 S 准证 COMPASS 打分",
  ],
  authors: [{ name: "sg.wangdadi.xyz" }],
  creator: "sg.wangdadi.xyz",
  publisher: "sg.wangdadi.xyz",
  applicationName: "SG WorkPass 2027",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_SG",
    alternateLocale: "zh_SG",
    url: SITE,
    siteName: "SG WorkPass 2027",
    title: "SG WorkPass 2027 — MOM Threshold & COMPASS Evaluator",
    description:
      "Real-time EP & S Pass 2026/2027 threshold + COMPASS calculator based on MOM Aug 2026 C1 benchmarks.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SG WorkPass 2027",
    description:
      "Real-time EP & S Pass 2026/2027 threshold + COMPASS calculator.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
