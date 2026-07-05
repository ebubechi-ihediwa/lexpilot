const founders = [
  {
    name: "Adaeze Okonkwo",
    role: "Co-Founder & CEO",
    bio: "Commercial lawyer turned legal-technologist; previously advised SMEs on contracts and regulatory compliance across West Africa.",
  },
  {
    name: "Kwame Mensah",
    role: "Co-Founder & Head of AI",
    bio: "ML/NLP engineer with a background building retrieval-augmented systems for regulated industries.",
  },
  {
    name: "Njeri Wanjiru",
    role: "Co-Founder & Head of Product",
    bio: "Product leader from East African fintech, focused on building financial and compliance tools SMEs actually use.",
  },
];

export default function Team() {
  return (
    <section id="team" className="lp-section py-24 px-6 border-b border-navy/10">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <span className="lp-eyebrow">Team</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-navy mt-3 leading-tight">
            Built by people who've sat on both sides of the contract.
          </h2>
        </div>

        <div className="mt-16 grid sm:grid-cols-3 gap-10">
          {founders.map((f) => (
            <div key={f.name} className="border-t-2 border-navy pt-6">
              <h3 className="font-serif text-xl text-navy mb-1">{f.name}</h3>
              <div className="text-xs uppercase tracking-wider text-gold-dark mb-4">{f.role}</div>
              <p className="text-sm text-ink/65 leading-relaxed mb-4">{f.bio}</p>
              <a href="#" className="text-xs text-navy/60 hover:text-navy underline underline-offset-2">
                LinkedIn
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
