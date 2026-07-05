import type { Metadata } from "next";
import { Mail, Clock, ShieldAlert } from "lucide-react";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact — LexPilot",
  description:
    "Join the LexPilot private beta, request a demo, or talk to our team about contract review and compliance tracking for your business.",
};

export default function ContactPage() {
  return (
    <>
      <section className="lp-section-alt py-16 px-6 border-b border-navy/10">
        <div className="max-w-5xl mx-auto">
          <span className="lp-eyebrow">Contact</span>
          <h1 className="font-serif text-3xl sm:text-4xl text-navy mt-3 leading-tight">
            Talk to the LexPilot team.
          </h1>
          <p className="mt-4 text-ink/70 leading-relaxed max-w-xl">
            Tell us about your business and we&apos;ll show you LexPilot
            running on a real contract.
          </p>
        </div>
      </section>
      <section className="py-16 px-6 max-w-5xl mx-auto grid md:grid-cols-3 gap-10">
        <div className="md:col-span-2">
          <ContactForm />
        </div>
        <div className="flex flex-col gap-5">
          <div className="lp-card p-6">
            <Mail className="w-5 h-5 text-gold-dark mb-3" strokeWidth={1.5} />
            <div className="text-sm font-semibold text-navy mb-1">Email us directly</div>
            <a href="mailto:hello@lexpilot.ai" className="text-sm text-ink/65 hover:text-navy">
              hello@lexpilot.ai
            </a>
          </div>
          <div className="lp-card p-6">
            <Clock className="w-5 h-5 text-gold-dark mb-3" strokeWidth={1.5} />
            <div className="text-sm font-semibold text-navy mb-1">Response time</div>
            <p className="text-sm text-ink/65">Within one business day, Lagos time (WAT).</p>
          </div>
          <div className="lp-card p-6">
            <ShieldAlert className="w-5 h-5 text-gold-dark mb-3" strokeWidth={1.5} />
            <div className="text-sm font-semibold text-navy mb-1">Not legal advice</div>
            <p className="text-sm text-ink/65">
              LexPilot does not replace a licensed attorney. See our{" "}
              <a href="/legal-disclaimer" className="underline">legal disclaimer</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
