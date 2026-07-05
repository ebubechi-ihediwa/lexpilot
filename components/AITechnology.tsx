import { BrainCircuit, Database, ListChecks } from "lucide-react";

const layers = [
  {
    icon: BrainCircuit,
    title: "Clause extraction & risk flagging",
    body: "An LLM parses uploaded contracts, isolates individual clauses, classifies clause type (indemnity, liability, termination, IP assignment, and more), and explains identified risks in plain language rather than legal jargon.",
  },
  {
    icon: Database,
    title: "Retrieval-augmented generation",
    body: "Answers to compliance questions are grounded in retrieved statute and regulation text — not generated purely from the model's general training. This retrieval step is designed specifically to reduce hallucinated legal claims.",
  },
  {
    icon: ListChecks,
    title: "Rules-based deadline engine",
    body: "A deterministic, rules-based engine tracks jurisdiction-specific regulatory deadlines. The LLM sits on top of it so business owners can ask natural-language questions like 'when is my next filing due?'",
  },
];

export default function AITechnology() {
  return (
    <section id="technology" className="lp-section py-24 px-6 border-b border-navy/10">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <span className="lp-eyebrow">AI technology</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-navy mt-3 leading-tight">
            Built to reduce hallucination, not just generate answers.
          </h2>
          <p className="mt-5 text-ink/70 leading-relaxed">
            Legal answers need to be grounded, not merely fluent. LexPilot
            combines a fine-tuned language model with retrieval over actual
            statute text and a deterministic deadline-tracking engine, so
            outputs are traceable back to a source, not just plausible-sounding.
          </p>
        </div>

        <div className="mt-16 grid lg:grid-cols-3 gap-px bg-navy/10">
          {layers.map((layer) => (
            <div key={layer.title} className="bg-paper p-8 flex flex-col">
              <layer.icon className="w-6 h-6 text-navy mb-5" strokeWidth={1.5} />
              <h3 className="font-serif text-lg text-navy mb-3">{layer.title}</h3>
              <p className="text-sm text-ink/65 leading-relaxed">{layer.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 border border-navy/10 p-8 grid sm:grid-cols-3 gap-8 bg-white">
          <div>
            <div className="text-xs uppercase tracking-wider text-ink/50 mb-2">Data sources</div>
            <p className="text-sm text-ink/70 leading-relaxed">
              Uploaded contracts, a regulatory-deadline calendar per
              jurisdiction, and an anonymized clause-pattern database.
            </p>
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider text-ink/50 mb-2">Encryption</div>
            <p className="text-sm text-ink/70 leading-relaxed">
              Documents are encrypted at rest and in transit, and are never
              used to train shared models without explicit consent.
            </p>
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider text-ink/50 mb-2">Grounding</div>
            <p className="text-sm text-ink/70 leading-relaxed">
              Compliance answers are retrieved from actual statute and
              regulation text, with sources referenced in the response.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
