"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="lp-card p-10 text-center">
        <CheckCircle2 className="w-10 h-10 text-gold-dark mx-auto mb-4" strokeWidth={1.5} />
        <div className="font-serif text-lg text-navy mb-2">Request received</div>
        <p className="text-sm text-ink/65 leading-relaxed">
          Thank you — a member of the LexPilot team will get back to you
          within one business day. For anything urgent, email{" "}
          <a href="mailto:hello@lexpilot.ai" className="text-navy underline">
            hello@lexpilot.ai
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      className="lp-card p-8 grid gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="text-xs text-ink/50 mb-2 block">Full name</label>
          <input
            required
            type="text"
            className="w-full bg-white border border-navy/15 px-4 py-3 text-sm text-ink placeholder:text-ink/30 focus:outline-none focus:border-navy"
            placeholder="Amara Chukwu"
          />
        </div>
        <div>
          <label className="text-xs text-ink/50 mb-2 block">Work email</label>
          <input
            required
            type="email"
            className="w-full bg-white border border-navy/15 px-4 py-3 text-sm text-ink placeholder:text-ink/30 focus:outline-none focus:border-navy"
            placeholder="amara@company.com"
          />
        </div>
      </div>

      <div>
        <label className="text-xs text-ink/50 mb-2 block">Company</label>
        <input
          type="text"
          className="w-full bg-white border border-navy/15 px-4 py-3 text-sm text-ink placeholder:text-ink/30 focus:outline-none focus:border-navy"
          placeholder="Company Ltd"
        />
      </div>

      <div>
        <label className="text-xs text-ink/50 mb-2 block">What are you looking for?</label>
        <select className="w-full bg-white border border-navy/15 px-4 py-3 text-sm text-ink focus:outline-none focus:border-navy">
          <option>Join the private beta</option>
          <option>Request a demo</option>
          <option>Accountant / law-firm partnership</option>
          <option>Enterprise API access</option>
          <option>Something else</option>
        </select>
      </div>

      <div>
        <label className="text-xs text-ink/50 mb-2 block">Message</label>
        <textarea
          rows={4}
          className="w-full bg-white border border-navy/15 px-4 py-3 text-sm text-ink placeholder:text-ink/30 focus:outline-none focus:border-navy"
          placeholder="Tell us about your business and what you're trying to solve."
        />
      </div>

      <button type="submit" className="lp-btn-primary px-6 py-3 text-sm w-full sm:w-fit">
        Send Request
      </button>
    </form>
  );
}
