import {
  FileText,
  ShieldCheck,
  Calendar,
  AlertCircle,
  FileCheck2,
  Scale,
} from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "Clause-by-clause review",
    body: "Upload any contract and get a structured breakdown of every clause, categorized and explained in plain English.",
  },
  {
    icon: AlertCircle,
    title: "Risk flagging",
    body: "Risky terms — one-sided indemnities, unlimited liability, silent auto-renewals — are flagged with a severity rating and a plain-language reason.",
  },
  {
    icon: Calendar,
    title: "Compliance deadline calendar",
    body: "A running calendar of tax filings, registration renewals, and licensing deadlines specific to your country, state, and sector.",
  },
  {
    icon: FileCheck2,
    title: "Template drafting",
    body: "Generate a first draft of standard documents — NDAs, service agreements, employment offers — ready for you or your counsel to adapt.",
  },
  {
    icon: ShieldCheck,
    title: "Encrypted, confidential storage",
    body: "Every uploaded document is encrypted and never shared with third parties or used to train shared models without your consent.",
  },
  {
    icon: Scale,
    title: "Plain-English explanations",
    body: "Every finding is explained the way a patient lawyer would explain it to a friend — not in the language it was written in.",
  },
];

export default function Features() {
  return (
    <section id="features" className="lp-section-alt py-24 px-6 border-b border-navy/10">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <span className="lp-eyebrow">What LexPilot does</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-navy mt-3 leading-tight">
            Everything a small business needs from routine legal work.
          </h2>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-navy/10">
          {features.map((f) => (
            <div key={f.title} className="bg-white p-8">
              <f.icon className="w-6 h-6 text-navy mb-5" strokeWidth={1.5} />
              <h3 className="font-serif text-lg text-navy mb-3">{f.title}</h3>
              <p className="text-sm text-ink/65 leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
