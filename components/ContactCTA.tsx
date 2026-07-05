import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="lp-section py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <span className="lp-eyebrow">Get started</span>
        <h2 className="font-serif text-3xl sm:text-4xl text-navy mt-3 leading-tight">
          Stop guessing at what you signed.
        </h2>
        <p className="mt-5 text-ink/70 leading-relaxed max-w-xl mx-auto">
          Join the LexPilot private beta and get your next contract reviewed
          in plain English, or bring your compliance deadlines under one
          calendar.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/contact" className="lp-btn-primary px-7 py-3.5 text-sm">
            Join the Private Beta
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
          <Link href="/contact" className="lp-btn-outline px-7 py-3.5 text-sm">
            Talk to Our Team
          </Link>
        </div>
      </div>
    </section>
  );
}
