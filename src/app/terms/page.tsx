import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Scale } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service — SG WorkPass 2027",
  description:
    "Terms of Service for sg.wangdadi.xyz — calculator disclaimer, digital product refund policy, and liability.",
  alternates: { canonical: "/terms" },
};

const email = "support@sg.wangdadi.xyz";

export default function TermsPage() {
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
          <Scale className="h-3.5 w-3.5" /> Terms of Service · sg.wangdadi.xyz
        </div>

        <h1 className="text-3xl font-bold tracking-tight">Terms of Service</h1>
        <p className="mt-2 text-sm text-zinc-500">
          Please read these terms before using sg.wangdadi.xyz or purchasing the digital guide.
        </p>

        {/* ENGLISH */}
        <section className="mt-10 space-y-5 text-sm leading-relaxed text-zinc-700">
          <Section title="1. No official assessment">
            The salary-threshold and COMPASS calculators on this site are provided for
            <b> general educational purposes only</b>. Results are estimates computed from
            publicly available MOM guidelines and the official Aug 2026 C1 benchmark PDF.
            They are <b>not</b> an official MOM assessment, do not guarantee eligibility,
            and carry no legal weight. Always submit your application through MOM's EP
            eService SAT for a binding determination.
          </Section>

          <Section title="2. Accuracy of data">
            We source all salary thresholds and COMPASS C1 p65/p90 values directly from the
            official MOM "Compass Assessment Framework C1 Benchmarks" PDF (Aug 2026 release)
            and interpolate linearly for ages between 23 and 45. While every reasonable effort
            is made to keep data current, we do not warrant the absolute accuracy of any
            number shown. MOM may update thresholds mid-year without prior announcement.
          </Section>

          <Section title="3. Digital guide — license">
            The paid digital guide ($9 USD, "2027 Singapore EP / S Pass Application
            Checklist + Fill-in Templates") is a single-user personal license. You may:
            <ul className="mt-1 list-disc pl-5 space-y-0.5">
              <li>Download the PDF and Notion template to your own device.</li>
              <li>Duplicate the Notion template into your own workspace.</li>
              <li>Use it to prepare your own application or applications you manage.</li>
            </ul>
            You may <b>not</b>: redistribute, resell, sublicense, or publicly host the guide
            in full or in part without our written consent. Sharing the PDF on a team drive
            or with a third party for the purpose of helping others prepare applications is
            permitted within reasonable bounds.
          </Section>

          <Section title="4. Digital guide — refund policy">
            We offer a <b>7-day no-questions-asked refund</b> from purchase. To request a
            refund, email <a className="underline" href={`mailto:${email}`}>{email}</a> within
            7 days and we will process it through your original payment method within 3
            business days. After 7 days, all sales are final — this is standard for digital
            products that can be downloaded.
            <p className="mt-2 text-xs text-zinc-500">
              <b>Tip:</b> Use the free calculator on the home page first to confirm the guide
              is relevant to your situation before purchasing.
            </p>
          </Section>

          <Section title="5. Updates to the guide">
            Purchasers receive free updates to the digital guide for one calendar year from
            the date of purchase (through Dec 2027 for any purchase made in 2026). Updated
            versions will be delivered via the same checkout provider; no additional payment
            is required.
          </Section>

          <Section title="6. Affiliate links">
            Some pages contain affiliate or sponsored links (marked "Sponsored"). If you
            purchase a service through those links, we may receive a small referral fee.
            This does not affect the price you pay. We only promote services we have
            independently reviewed and believe are useful.
          </Section>

          <Section title="7. Limitation of liability">
            sg.wangdadi.xyz and its operators shall not be liable for any indirect,
            incidental, special, consequential, or punitive damages, or any loss of profits
            or revenues, arising out of or in any way connected with your use of this site or
            its content. In no event shall our total liability exceed the amount you paid
            for the digital product (if any).
          </Section>

          <Section title="8. Modifications">
            We may modify these terms at any time by posting the updated version on this page
            with a revised "Last updated" date. Continued use of the site after changes
            constitutes acceptance.
          </Section>

          <Section title="9. Governing law">
            These terms are governed by the laws of Singapore. Any dispute arising from this
            site or the digital product shall be brought exclusively in the courts of
            Singapore.
          </Section>

          <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 text-xs text-zinc-600">
            <b>Questions?</b> Email <a className="underline" href={`mailto:${email}`}>{email}</a>.
            We usually reply within one business day.
          </div>
        </section>

        {/* --- 中文版本 --- */}
        <hr className="my-10 border-zinc-200" />

        <h2 className="text-xl font-bold text-zinc-900">服务条款 (中文摘要)</h2>
        <p className="mt-1 text-xs text-zinc-500">最后更新：2026 年 12 月</p>

        <section className="mt-5 space-y-4 text-sm leading-relaxed text-zinc-700">
          <Section title="非官方评估">
            本网站提供的薪资门槛与 COMPASS 计算器仅供 <b>一般教育参考</b>，结果为
            基于公开 MOM 指引与 Aug 2026 C1 基准 PDF 的估算。<b>非</b> MOM 官方评估、
            不代表真实资格、不具备法律效力。官方评估请务必通过 MOM EP eService SAT
            递交。
          </Section>
          <Section title="数据准确性">
            所有薪资门槛与 COMPASS C1 p65/p90 值直接取自 MOM 官方 PDF
            （Aug 2026 发布），23–45 岁之间采用线性插值计算。已尽力核实，
            但不保证绝对准确。MOM 可能年中更新门槛而不提前通知。
          </Section>
          <Section title="数字产品许可">
            付费数字指南（$9 USD）为 <b>单用户个人许可</b>。可用于本人或所管理
            的申请；不得转售、再次授权或公开托管。团队共享有限允许。
          </Section>
          <Section title="退款政策">
            <b>7 天无理由退款</b>。购买后 7 天内发邮件至
            <a className="underline" href={`mailto:${email}`}>{email}</a> 即可，
            3 个工作日内原路退回。7 天后概不退款（数字产品可下载后不支持）。
          </Section>
          <Section title="更新">
            购买后一年内（2026 年购买 → 2027 年底）免费获得指南更新。
          </Section>
          <Section title="免责声明">
            本网站及其运营方对任何间接、附带、特殊、后果性或惩罚性损害
            概不负责，总额不超过您为数字产品支付的金额。
          </Section>
          <Section title="适用法律">
            本条款适用新加坡法律，争议提交新加坡专属法院。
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
