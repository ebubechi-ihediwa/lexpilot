import { Upload, ScanSearch, FileWarning, BellRing } from "lucide-react";

const steps = [
  {
    icon: Upload,
    step: "01",
    title: "Upload or ask",
    body: "Upload a contract (PDF or Word) or type a compliance question in plain language.",
  },
  {
    icon: ScanSearch,
    step: "02",
    title: "AI review",
    body: "LexPilot extracts each clause, classifies it, and checks it against known risk patterns and relevant regulation.",
  },
  {
    icon: FileWarning,
    step: "03",
    title: "Plain-English findings",
    body: "You receive a clause-by-clause summary with risks flagged and explained — no legal jargon, no guesswork.",
  },
  {
    icon: BellRing,
    step: "04",
    title: "Ongoing tracking",
    body: "Your compliance calendar updates automatically, and you're reminded ahead of filing and renewal deadlines.",
  },
];

export default function HowItWorks() {
  return (
    <section className="lp-section py-24 px-6 border-b border-navy/10">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <span className="lp-eyebrow">How it works</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-navy mt-3 leading-tight">
            From upload to answer in minutes, not weeks.
          </h2>
        </div>

        <div className="mt-16 grid md:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <div key={s.title} className="relative">
              <div className="flex items-center gap-3 mb-5">
                <span className="font-serif text-3xl text-navy/20">{s.step}</span>
                <s.icon className="w-5 h-5 text-gold-dark" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-lg text-navy mb-2">{s.title}</h3>
              <p className="text-sm text-ink/65 leading-relaxed">{s.body}</p>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-3 right-0 translate-x-1/2 w-8 border-t border-navy/15" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
