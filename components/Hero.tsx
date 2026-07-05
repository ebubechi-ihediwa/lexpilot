import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function Hero() {
  return (
    <section className="lp-section border-b border-navy/10">
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-24 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-2 mb-6">
            <span className="lp-label">Private Beta &middot; Nigeria &middot; Kenya &middot; South Africa</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-navy">
            Contracts and compliance,
            <br />
            <span className="italic text-gold-dark">in plain English.</span>
          </h1>
          <p className="mt-7 text-lg text-ink/70 max-w-xl leading-relaxed">
            LexPilot is an AI compliance and contract-review assistant built
            for small businesses that can&apos;t afford full-time legal
            counsel. Upload a contract or ask a compliance question — get a
            plain-language answer, not a bill by the hour.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-4">
            <Link href="/contact" className="lp-btn-primary px-7 py-3.5 text-sm">
              Join the Private Beta
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
            <Link href="#product-visuals" className="lp-btn-outline px-7 py-3.5 text-sm">
              See How It Works
            </Link>
          </div>
          <div className="mt-10 flex items-start gap-3 border-t border-navy/10 pt-6 max-w-xl">
            <ShieldCheck className="w-5 h-5 text-navy/60 mt-0.5 shrink-0" strokeWidth={1.5} />
            <p className="text-xs text-ink/50 leading-relaxed">
              LexPilot is a decision-support and drafting-assistance tool. It
              does not replace a licensed attorney. Significant contracts
              should always be reviewed by qualified counsel.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="lp-card p-1">
            <div className="border border-navy/10 p-6">
              <div className="flex items-center justify-between border-b border-navy/10 pb-3 mb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-navy/60">
                  Contract Review
                </span>
                <span className="text-xs px-2 py-1 bg-gold/15 text-gold-dark font-medium">
                  2 risks flagged
                </span>
              </div>
              <div className="font-serif text-sm text-ink/50 mb-1">
                Vendor Services Agreement — Clause 8.2
              </div>
              <p className="text-sm text-ink/80 leading-relaxed border-l-2 border-gold pl-4 italic">
                &ldquo;...Client shall indemnify Vendor against any and all
                claims, damages, and liabilities arising from Vendor&apos;s
                performance, regardless of Vendor&apos;s negligence...&rdquo;
              </p>
              <div className="mt-4 bg-navy/[0.03] border border-navy/10 p-4">
                <div className="text-xs font-semibold text-navy mb-1.5">
                  Plain English
                </div>
                <p className="text-sm text-ink/70 leading-relaxed">
                  This clause makes you responsible for the vendor&apos;s own
                  mistakes, even if they&apos;re careless. Most standard
                  agreements limit this to your own actions.
                </p>
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs text-ink/50">
                <span className="w-2 h-2 rounded-full bg-red-700/70" />
                High risk — recommend renegotiation
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
