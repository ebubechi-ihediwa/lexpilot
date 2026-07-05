import Link from "next/link";
import { ShieldCheck, Lock, Scale, FileWarning } from "lucide-react";

export default function TrustCompliance() {
  return (
    <section id="trust" className="lp-section-alt py-24 px-6 border-b border-navy/10">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <span className="lp-eyebrow">Trust &amp; compliance</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-navy mt-3 leading-tight">
            We take handling legal documents seriously.
          </h2>
        </div>

        <div className="mt-12 border-2 border-navy bg-white p-8 sm:p-10 flex flex-col sm:flex-row gap-6 items-start">
          <FileWarning className="w-8 h-8 text-navy shrink-0" strokeWidth={1.5} />
          <div>
            <h3 className="font-serif text-xl text-navy mb-3">
              LexPilot is not a substitute for a licensed attorney.
            </h3>
            <p className="text-sm text-ink/75 leading-relaxed max-w-3xl">
              LexPilot is a decision-support and drafting-assistance tool. It
              does not provide legal advice, does not create an
              attorney-client relationship, and is not a replacement for
              review by qualified legal counsel. Significant contracts —
              anything with material financial, employment, or legal
              consequences — should always be reviewed by a licensed attorney
              before signing. Read our full{" "}
              <Link href="/legal-disclaimer" className="underline font-medium text-navy">
                legal disclaimer
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="mt-10 grid sm:grid-cols-3 gap-px bg-navy/10">
          <div className="bg-white p-8">
            <Lock className="w-6 h-6 text-navy mb-4" strokeWidth={1.5} />
            <h4 className="font-serif text-lg text-navy mb-2">Encrypted by default</h4>
            <p className="text-sm text-ink/65 leading-relaxed">
              Every document you upload is encrypted at rest and in transit.
            </p>
          </div>
          <div className="bg-white p-8">
            <ShieldCheck className="w-6 h-6 text-navy mb-4" strokeWidth={1.5} />
            <h4 className="font-serif text-lg text-navy mb-2">Never shared</h4>
            <p className="text-sm text-ink/65 leading-relaxed">
              Your documents are never shared with third parties or used to
              train shared models without your explicit consent.
            </p>
          </div>
          <div className="bg-white p-8">
            <Scale className="w-6 h-6 text-navy mb-4" strokeWidth={1.5} />
            <h4 className="font-serif text-lg text-navy mb-2">Human counsel matters</h4>
            <p className="text-sm text-ink/65 leading-relaxed">
              We actively encourage users to route significant contracts to
              qualified counsel — and are building partnerships with law
              firms to make that easier.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
