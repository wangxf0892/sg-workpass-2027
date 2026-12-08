import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy — SG WorkPass 2027",
  description:
    "Privacy Policy for sg.wangdadi.xyz. What we collect, how we use it, and your rights.",
  alternates: { canonical: "/privacy" },
};

const email = "support@sg.wangdadi.xyz";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <header className="border-b border-zinc-100 bg-zinc-50">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-600 hover:text-zinc-900"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Calculator
          </Link>
          <div className="text-[11px] text-zinc-500">Last updated: Dec 2026</div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700">
          <Shield className="h-3.5 w-3.5" /> Privacy Policy · sg.wangdadi.xyz
        </div>

        <h1 className="text-3xl font-bold tracking-tight">Privacy Policy</h1>
        <p className="mt-2 text-sm text-zinc-500">
          Your privacy matters. This page explains exactly what we collect — and what we don't.
        </p>

        {/* ENGLISH VERSION — static, no client state */}
        <section className="mt-10 space-y-5 text-sm leading-relaxed text-zinc-700">
          <Section title="1. Who we are">
            sg.wangdadi.xyz is an independent educational resource that provides a free
            Singapore EP / S Pass salary-threshold and COMPASS calculator, plus a paid
            digital guide. We are not affiliated with MOM (Ministry of Manpower) or any
            Singapore government body.
          </Section>

          <Section title="2. What we do NOT collect">
            We do <b>not</b> collect your name, email, phone number, address, passport number,
            FIN/NRIC, salary history, or any other personally identifiable information (PII)
            when you use the free calculator. Calculator inputs stay in your browser tab only
            — we never transmit them to our servers unless you explicitly click "Copy Shareable
            Link", in which case the values become part of the URL query string that you
            control and can delete at any time.
          </Section>

          <Section title="3. What we do collect (server-side logs)">
            Like all websites, our hosting provider automatically logs anonymised request
            metadata: date/time, referring page, browser type, and a partial IP address
            (truncated, not personally identifiable). We use these logs only for aggregate
            traffic analysis and to prevent abuse. We do <b>not</b> sell or share them.
          </Section>

          <Section title="4. Cookies and analytics">
            We do not use third-party tracking cookies, fingerprinting, or cross-site
            advertising. We may use a minimal first-party session cookie to remember your
            language preference (English / 中文). You can clear cookies at any time via your
            browser settings. The mobile "offer bar dismissed" state is stored in your
            browser's <code>localStorage</code> — again, nothing leaves your device.
          </Section>

          <Section title="5. Paid digital product">
            If you purchase the digital guide ($9 USD), payment is processed by a third-party
            checkout provider (Creem / Gumroad / Stripe). We receive only the minimum order
            information required to deliver the file (e.g. a download link or product page).
            We do not store payment card numbers, nor do we receive them — card data is handled
            exclusively by the PCI-compliant payment processor.
          </Section>

          <Section title="6. Email correspondence">
            If you email us at <a className="underline" href={`mailto:${email}`}>{email}</a>,
            we will keep your message for up to 90 days to respond, then delete it. We do not
            add you to any mailing list unless you explicitly opt in.
          </Section>

          <Section title="7. Third-party links">
            Pages on this site may contain outbound links (e.g. MOM, EOR providers, remittance
            comparison tools). We are not responsible for the privacy practices of those
            third-party sites. Please review their own policies before submitting any data.
          </Section>

          <Section title="8. Your rights">
            You may request access to, correction of, or deletion of any personal data we hold
            by writing to <a className="underline" href={`mailto:${email}`}>{email}</a>. We will
            respond within 30 days, subject to any legal retention obligations.
          </Section>

          <Section title="9. Children">
            This site is not directed at anyone under 13. We do not knowingly collect
            information from minors.
          </Section>

          <Section title="10. Changes to this policy">
            We may update this policy to reflect new features or legal requirements. The
            "Last updated" date at the top of this page will change. Substantive changes will
            be announced via a site banner.
          </Section>

          <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 text-xs text-zinc-600">
            <b>Questions?</b> Email <a className="underline" href={`mailto:${email}`}>{email}</a>.
            We read every message.
          </div>
        </section>

        {/* --- 中文版本 (Chinese summary) --- */}
        <hr className="my-10 border-zinc-200" />

        <h2 className="text-xl font-bold text-zinc-900">隐私政策 (中文摘要)</h2>
        <p className="mt-1 text-xs text-zinc-500">最后更新：2026 年 12 月</p>

        <section className="mt-5 space-y-4 text-sm leading-relaxed text-zinc-700">
          <Section title="我们是谁">
            sg.wangdadi.xyz 是一个独立教育资源网站，提供免费的新加坡 EP / S Pass
            薪资门槛与 COMPASS 计算器，以及付费数字指南。我们与 MOM（新加坡人力部）
            或任何政府机构均无关联。
          </Section>
          <Section title="我们不收集什么">
            使用免费计算器时，我们 <b>不</b> 收集您的姓名、邮箱、电话、地址、护照、
            FIN/NRIC、薪资历史或任何个人可识别信息 (PII)。您的计算结果仅保存在
            浏览器标签页中 —— 除非您主动点击"复制分享链接"（结果会进入 URL query
            参数），我们的服务器完全看不到这些数据。
          </Section>
          <Section title="服务器端日志">
            与所有网站一样，托管商会自动记录匿名请求元数据（日期、来源页面、浏览器
            类型、部分被截断的 IP 地址）。仅用于聚合流量分析和防止滥用，不对外出售
            或分享。
          </Section>
          <Section title="Cookie 与分析">
            我们不使用第三方追踪 Cookie、设备指纹或跨站广告。只会用最小化的
            第一方 Cookie 记录语言偏好（English / 中文）。mobile offer bar 关闭状态
            存在浏览器 <code>localStorage</code> —— 数据不出您的设备。
          </Section>
          <Section title="付费数字产品">
            若您购买数字指南（$9 USD），支付由第三方结账服务商处理。我们只收到
            交付文件所需的最少订单信息，不存储也不接收信用卡号（由 PCI 合规支付
            方处理）。
          </Section>
          <Section title="联系方式">
            有疑问？请发邮件至 <a className="underline" href={`mailto:${email}`}>{email}</a>。
          </Section>
        </section>
      </main>

      <footer className="border-t border-zinc-200 py-4 text-center text-xs text-zinc-400">
        © 2026 sg.wangdadi.xyz · <Link href="/" className="hover:text-zinc-600">← Back to Calculator</Link>
      </footer>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-1 text-sm font-semibold text-zinc-900">{title}</h2>
      <p>{children}</p>
    </div>
  );
}
