import { Handshake, FileCheck2, Beaker } from "lucide-react";

const stats = [
  {
    icon: FileCheck2,
    value: "300+",
    label: "Contracts reviewed in private beta",
  },
  {
    icon: Handshake,
    value: "2",
    label: "Accounting-firm partnership conversations underway",
  },
  {
    icon: Beaker,
    value: "Live",
    label: "Contract review, running in private beta today",
  },
];

export default function Traction() {
  return (
    <section id="traction" className="lp-section py-24 px-6 border-b border-navy/10">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <span className="lp-eyebrow">Traction</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-navy mt-3 leading-tight">
            Early days, honestly reported.
          </h2>
          <p className="mt-5 text-ink/70 leading-relaxed">
            LexPilot is in private beta. These are modest numbers by design —
            we are still validating the product with a small group of
            businesses before opening access more broadly.
          </p>
        </div>

        <div className="mt-16 grid sm:grid-cols-3 gap-px bg-navy/10">
          {stats.map((s) => (
            <div key={s.label} className="bg-white p-8 text-center">
              <s.icon className="w-6 h-6 text-gold-dark mx-auto mb-5" strokeWidth={1.5} />
              <div className="font-serif text-4xl text-navy mb-2">{s.value}</div>
              <p className="text-sm text-ink/65 leading-relaxed">{s.label}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-xs text-ink/45 max-w-2xl">
          Figures reflect our private beta cohort as of mid-2026 and will be
          updated as the product moves toward general availability.
        </p>
      </div>
    </section>
  );
}
