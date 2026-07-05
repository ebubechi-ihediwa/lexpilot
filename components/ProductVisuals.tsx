import { AlertTriangle, Calendar, ShieldAlert, FileSignature, CircleCheck } from "lucide-react";

export default function ProductVisuals() {
  return (
    <section id="product-visuals" className="lp-section py-24 px-6 border-b border-navy/10">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <span className="lp-eyebrow">Inside LexPilot</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-navy mt-3 leading-tight">
            What it actually looks like.
          </h2>
          <p className="mt-5 text-ink/70 leading-relaxed">
            Sample screens from the LexPilot product, with illustrative data.
          </p>
        </div>

        <div className="mt-16 grid lg:grid-cols-2 gap-10">
          {/* Contract review mockup */}
          <div className="lp-card">
            <div className="flex items-center justify-between px-6 py-4 border-b border-navy/10 bg-navy text-white">
              <span className="text-sm font-medium">Contract Review — Lease_Agreement_v2.pdf</span>
              <span className="text-xs text-white/60">Clause 14 of 22</span>
            </div>
            <div className="p-6">
              <div className="text-xs uppercase tracking-wider text-ink/50 mb-2">
                Clause 14 — Early Termination
              </div>
              <p className="text-sm text-ink/80 leading-relaxed border-l-2 border-red-700/60 pl-4 italic bg-red-50/50 py-2">
                &ldquo;...Tenant may not terminate this Agreement prior to the
                expiration of the term for any reason, and shall remain liable
                for the full remaining rent regardless of circumstance...&rdquo;
              </p>
              <div className="mt-4 flex items-start gap-3 bg-navy/[0.03] border border-navy/10 p-4">
                <AlertTriangle className="w-4 h-4 text-red-700/80 mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs font-semibold text-navy mb-1">
                    Plain English — High Risk
                  </div>
                  <p className="text-sm text-ink/70 leading-relaxed">
                    You cannot exit this lease early under any condition,
                    including if the business closes. Most commercial leases
                    include a break clause or subletting option — this one
                    has neither.
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs">
                <span className="text-ink/50">Suggested action: request a break clause</span>
                <span className="px-2 py-1 bg-red-700/10 text-red-800 font-medium">High risk</span>
              </div>
            </div>
          </div>

          {/* Risk score summary card */}
          <div className="lp-card p-6">
            <div className="flex items-center gap-3 mb-6">
              <ShieldAlert className="w-5 h-5 text-navy" strokeWidth={1.5} />
              <span className="text-sm font-medium text-navy">Risk Score Summary</span>
            </div>
            <div className="flex items-end gap-4 mb-6">
              <span className="font-serif text-5xl text-navy">62</span>
              <span className="text-sm text-ink/50 mb-2">/ 100 — Moderate risk</span>
            </div>
            <div className="w-full h-2 bg-navy/10 mb-6">
              <div className="h-2 bg-gold" style={{ width: "62%" }} />
            </div>
            <div className="flex flex-col gap-3">
              {[
                { label: "Indemnity & liability", value: "High", tone: "text-red-800 bg-red-700/10" },
                { label: "Termination terms", value: "High", tone: "text-red-800 bg-red-700/10" },
                { label: "Payment terms", value: "Low", tone: "text-emerald-800 bg-emerald-700/10" },
                { label: "Confidentiality", value: "Low", tone: "text-emerald-800 bg-emerald-700/10" },
                { label: "IP assignment", value: "Medium", tone: "text-gold-dark bg-gold/15" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between border-t border-navy/10 pt-3 first:border-t-0 first:pt-0"
                >
                  <span className="text-sm text-ink/70">{row.label}</span>
                  <span className={`text-xs font-medium px-2 py-0.5 ${row.tone}`}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Compliance deadline calendar */}
          <div className="lp-card p-6">
            <div className="flex items-center gap-3 mb-6">
              <Calendar className="w-5 h-5 text-navy" strokeWidth={1.5} />
              <span className="text-sm font-medium text-navy">Compliance Calendar — Nigeria, Retail</span>
            </div>
            <div className="flex flex-col gap-4">
              {[
                { date: "Jul 21, 2026", title: "VAT return filing (monthly)", days: "17 days", urgent: true },
                { date: "Aug 15, 2026", title: "CAC annual return", days: "42 days", urgent: false },
                { date: "Sep 30, 2026", title: "Business premises license renewal", days: "88 days", urgent: false },
              ].map((d) => (
                <div key={d.title} className="flex items-center justify-between border-t border-navy/10 pt-4 first:border-t-0 first:pt-0">
                  <div>
                    <div className="text-sm text-navy font-medium">{d.title}</div>
                    <div className="text-xs text-ink/50 mt-0.5">{d.date}</div>
                  </div>
                  <span
                    className={`text-xs font-medium px-2 py-1 ${
                      d.urgent ? "bg-gold/15 text-gold-dark" : "bg-navy/5 text-ink/60"
                    }`}
                  >
                    Due in {d.days}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Template drafting preview */}
          <div className="lp-card">
            <div className="flex items-center justify-between px-6 py-4 border-b border-navy/10 bg-navy text-white">
              <span className="text-sm font-medium flex items-center gap-2">
                <FileSignature className="w-4 h-4" /> Template Drafting — Mutual NDA
              </span>
              <span className="text-xs text-white/60">Draft v1</span>
            </div>
            <div className="p-6 font-serif text-sm text-ink/80 leading-relaxed space-y-3">
              <p>
                <span className="font-semibold text-navy">1. Purpose.</span>{" "}
                The parties wish to explore a potential business relationship
                and, in connection with this purpose, may disclose certain
                confidential information to one another.
              </p>
              <p>
                <span className="font-semibold text-navy">2. Confidential Information.</span>{" "}
                &ldquo;Confidential Information&rdquo; means any non-public
                information disclosed by either party, whether oral, written,
                or electronic, that is designated as confidential...
              </p>
              <div className="flex items-center gap-2 text-xs text-ink/50 pt-2 border-t border-navy/10 not-italic font-sans">
                <CircleCheck className="w-3.5 h-3.5 text-emerald-700" />
                Ready to export &middot; recommend counsel review before signing
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
