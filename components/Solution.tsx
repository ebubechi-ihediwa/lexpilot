import { FileText, Calendar, FileCheck2 } from "lucide-react";

const pillars = [
  {
    icon: FileText,
    title: "Clause-by-clause review",
    body: "Upload a contract in PDF or Word. LexPilot's AI reads it clause by clause and flags risky terms — indemnity, auto-renewal, liability caps, termination — in plain English, not legalese.",
  },
  {
    icon: Calendar,
    title: "Deadline tracking",
    body: "Tell LexPilot your country, state, and sector. It tracks the tax filings, registration renewals, and licensing deadlines that apply to your business, and reminds you before they're due.",
  },
  {
    icon: FileCheck2,
    title: "Template drafting",
    body: "Need an NDA, a service agreement, or an employment offer letter? LexPilot drafts a standard template you can adapt, so you're not starting from a blank page.",
  },
];

export default function Solution() {
  return (
    <section id="solution" className="lp-section-alt py-24 px-6 border-b border-navy/10">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <span className="lp-eyebrow">The solution</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-navy mt-3 leading-tight">
            A legal assistant that speaks plainly, and never sleeps.
          </h2>
          <p className="mt-5 text-ink/70 leading-relaxed">
            LexPilot doesn&apos;t replace your lawyer. It replaces the gap
            where no lawyer was ever going to be — the everyday contracts and
            compliance questions that would otherwise go unchecked.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-10">
          {pillars.map((p) => (
            <div key={p.title} className="border-t-2 border-navy pt-6">
              <p.icon className="w-6 h-6 text-gold-dark mb-4" strokeWidth={1.5} />
              <h3 className="font-serif text-xl text-navy mb-3">{p.title}</h3>
              <p className="text-sm text-ink/65 leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
