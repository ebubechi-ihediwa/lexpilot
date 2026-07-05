const phases = [
  {
    phase: "01",
    title: "Contract review & risk flagging",
    status: "Live",
    body: "Upload a contract, receive clause-by-clause review with plain-English risk flags. Available today in private beta.",
  },
  {
    phase: "02",
    title: "Compliance deadline calendar",
    status: "In progress",
    body: "Jurisdiction-specific tax, registration, and licensing deadlines, tracked automatically and delivered as reminders.",
  },
  {
    phase: "03",
    title: "Template drafting",
    status: "Next",
    body: "Standard contract templates — NDAs, service agreements, employment offers — generated on demand.",
  },
  {
    phase: "04",
    title: "Multi-jurisdiction expansion",
    status: "Planned",
    body: "Extending regulatory coverage beyond Nigeria, Kenya, and South Africa to additional African markets.",
  },
  {
    phase: "05",
    title: "Accountant / law-firm partner API",
    status: "Planned",
    body: "An API allowing accounting and law firms to offer LexPilot's review and tracking tools directly to their own clients.",
  },
  {
    phase: "06",
    title: "Pan-African expansion",
    status: "Planned",
    body: "Broader continental rollout as jurisdiction coverage, partnerships, and infrastructure mature.",
  },
];

export default function Roadmap() {
  return (
    <section id="roadmap" className="lp-section-alt py-24 px-6 border-b border-navy/10">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <span className="lp-eyebrow">Roadmap</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-navy mt-3 leading-tight">
            Where LexPilot is headed.
          </h2>
        </div>

        <div className="mt-16 flex flex-col">
          {phases.map((p) => (
            <div
              key={p.phase}
              className="grid sm:grid-cols-12 gap-4 sm:gap-8 py-6 border-t border-navy/10 first:border-t-0"
            >
              <div className="sm:col-span-1 font-serif text-2xl text-navy/25">{p.phase}</div>
              <div className="sm:col-span-3 flex items-start">
                <h3 className="font-serif text-lg text-navy">{p.title}</h3>
              </div>
              <div className="sm:col-span-2">
                <span
                  className={`text-xs font-medium px-2 py-1 ${
                    p.status === "Live"
                      ? "bg-emerald-700/10 text-emerald-800"
                      : p.status === "In progress"
                      ? "bg-gold/15 text-gold-dark"
                      : "bg-navy/5 text-ink/50"
                  }`}
                >
                  {p.status}
                </span>
              </div>
              <div className="sm:col-span-6">
                <p className="text-sm text-ink/65 leading-relaxed">{p.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
