import { AlertCircle, Clock, FileWarning } from "lucide-react";

const items = [
  {
    icon: FileWarning,
    title: "Contracts go unread",
    body: "Vendor agreements, leases, and service contracts get signed with a scroll and a signature. Nobody has time — or a lawyer on retainer — to check what's actually in clause 12.",
  },
  {
    icon: Clock,
    title: "Deadlines get missed",
    body: "Tax filings, business registration renewals, and sector licensing all run on their own calendars. Miss one and the fallout is fines, back-interest, or a lapsed license.",
  },
  {
    icon: AlertCircle,
    title: "Exposure goes unnoticed",
    body: "A one-sided indemnity clause or an auto-renewal with no exit ramp looks the same as any other paragraph — until it costs real money, months later.",
  },
];

export default function Problem() {
  return (
    <section className="lp-section py-24 px-6 border-b border-navy/10">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <span className="lp-eyebrow">The problem</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-navy mt-3 leading-tight">
            Legal review is a luxury most small businesses go without.
          </h2>
          <p className="mt-5 text-ink/70 leading-relaxed">
            Professional legal counsel is priced for the matters that clearly
            justify it — litigation, major transactions, disputes. It is
            rarely priced for the routine work: the NDA before a pitch, the
            supplier contract, the annual license renewal. So most small
            businesses simply go without, and hope nothing in the fine print
            comes back to bite them.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-px bg-navy/10">
          {items.map((item) => (
            <div key={item.title} className="bg-paper p-8">
              <item.icon className="w-6 h-6 text-navy mb-5" strokeWidth={1.5} />
              <h3 className="font-serif text-xl text-navy mb-3">{item.title}</h3>
              <p className="text-sm text-ink/65 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
