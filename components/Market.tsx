import { Globe2, Users, Building2 } from "lucide-react";

const segments = [
  {
    icon: Users,
    title: "SMEs & freelancers",
    body: "Small business owners and independent professionals signing contracts regularly with no in-house legal support.",
  },
  {
    icon: Building2,
    title: "Early-stage startups",
    body: "Founders handling their first vendor agreements, employment offers, and NDAs before they can justify outside counsel.",
  },
  {
    icon: Globe2,
    title: "Accounting & law firms",
    body: "Firms that want to offer contract review and compliance tracking to their own SME clients via the LexPilot API.",
  },
];

export default function Market() {
  return (
    <section id="market" className="lp-section-alt py-24 px-6 border-b border-navy/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <span className="lp-eyebrow">Market</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-navy mt-3 leading-tight">
              Launching where the gap is widest.
            </h2>
            <p className="mt-5 text-ink/70 leading-relaxed">
              LexPilot is launching in Nigeria, Kenya, and South Africa —
              markets with large, fast-growing SME sectors and a persistent
              shortage of affordable legal services for routine business
              needs.
            </p>
            <div className="mt-8 border border-navy/10 bg-white p-6">
              <div className="text-xs uppercase tracking-wider text-ink/50 mb-3">Revenue model</div>
              <ul className="flex flex-col gap-3 text-sm text-ink/70">
                <li className="border-t border-navy/10 pt-3 first:border-t-0 first:pt-0">
                  <span className="font-medium text-navy">Freemium —</span>{" "}
                  a limited number of free contract reviews per month
                </li>
                <li className="border-t border-navy/10 pt-3">
                  <span className="font-medium text-navy">Subscription —</span>{" "}
                  unlimited reviews and full deadline tracking
                </li>
                <li className="border-t border-navy/10 pt-3">
                  <span className="font-medium text-navy">Enterprise API —</span>{" "}
                  for accounting and law firms serving their own clients
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-3 gap-px bg-navy/10">
            {segments.map((s) => (
              <div key={s.title} className="bg-white p-8">
                <s.icon className="w-6 h-6 text-navy mb-5" strokeWidth={1.5} />
                <h3 className="font-serif text-lg text-navy mb-3">{s.title}</h3>
                <p className="text-sm text-ink/65 leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
