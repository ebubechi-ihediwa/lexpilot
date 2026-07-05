import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — LexPilot",
  description:
    "The terms governing use of LexPilot's AI contract-review and compliance-tracking service.",
};

const sections = [
  {
    title: "1. Acceptance of terms",
    body: [
      "By creating an account or using LexPilot, you agree to these Terms of Service. If you are using LexPilot on behalf of a business, you represent that you have authority to bind that business to these terms.",
    ],
  },
  {
    title: "2. Description of service",
    body: [
      "LexPilot provides AI-assisted contract review, risk flagging, compliance deadline tracking, and template drafting for small businesses, freelancers, and their advisers.",
      "LexPilot is a decision-support and drafting-assistance tool. It does not provide legal advice, does not create an attorney-client relationship, and its outputs should not be treated as a substitute for review by a licensed attorney. See our Legal Disclaimer for full detail.",
    ],
  },
  {
    title: "3. Accounts",
    body: [
      "You are responsible for maintaining the confidentiality of your account credentials and for all activity that occurs under your account.",
      "You must provide accurate information when creating your account, including the jurisdiction and sector information used to determine applicable compliance deadlines.",
    ],
  },
  {
    title: "4. Subscription plans and billing",
    body: [
      "LexPilot offers a free tier with a limited number of contract reviews per month, a paid subscription for unlimited reviews and full deadline tracking, and an enterprise API plan for accounting and law firms.",
      "Paid subscriptions renew automatically unless canceled before the renewal date. Fees are non-refundable except where required by law.",
      "We may change subscription pricing with at least 30 days' notice to existing subscribers.",
    ],
  },
  {
    title: "5. Acceptable use",
    body: [
      "You agree not to upload documents you do not have the right to share, use LexPilot to generate content for unlawful purposes, or attempt to reverse-engineer or extract the underlying models or regulatory database.",
      "You agree not to rely on LexPilot's output as a final legal determination for any matter with material financial, employment, or legal consequences without review by qualified counsel.",
    ],
  },
  {
    title: "6. Ownership of content",
    body: [
      "You retain ownership of the documents you upload and the templates you generate through LexPilot.",
      "LexPilot retains ownership of its underlying models, software, regulatory database, and anonymized clause-pattern data.",
    ],
  },
  {
    title: "7. Accuracy and limitations",
    body: [
      "LexPilot's outputs are generated using AI models grounded in retrieved regulatory text and internal risk-pattern data, but may still contain errors, omissions, or outdated information, particularly as laws and regulations change.",
      "We do not guarantee that LexPilot's outputs are complete, current, or applicable to your specific circumstances. You are responsible for verifying material outputs, especially compliance deadlines and risk assessments, before relying on them.",
    ],
  },
  {
    title: "8. Disclaimer of warranties",
    body: [
      "LexPilot is provided \"as is\" and \"as available,\" without warranties of any kind, whether express or implied, including warranties of merchantability, fitness for a particular purpose, or non-infringement.",
    ],
  },
  {
    title: "9. Limitation of liability",
    body: [
      "To the maximum extent permitted by law, LexPilot and its founders, employees, and partners are not liable for any indirect, incidental, or consequential damages arising from use of the service, including damages arising from reliance on contract review, risk flags, deadline tracking, or generated templates without independent verification.",
    ],
  },
  {
    title: "10. Termination",
    body: [
      "You may cancel your account at any time. We may suspend or terminate accounts that violate these terms, misuse the service, or pose a security risk to other users.",
    ],
  },
  {
    title: "11. Governing law",
    body: [
      "These terms are governed by the laws of the Federal Republic of Nigeria, without regard to conflict-of-law principles, unless otherwise required by the law of your jurisdiction as a mandatory consumer protection.",
    ],
  },
  {
    title: "12. Changes to these terms",
    body: [
      "We may update these terms from time to time. Material changes will be communicated to account holders by email in advance of taking effect.",
    ],
  },
  {
    title: "13. Contact",
    body: ["Questions about these terms can be sent to hello@lexpilot.ai."],
  },
];

export default function TermsPage() {
  return (
    <>
      <section className="lp-section-alt py-16 px-6 border-b border-navy/10">
        <div className="max-w-3xl mx-auto">
          <span className="lp-eyebrow">Legal</span>
          <h1 className="font-serif text-3xl sm:text-4xl text-navy mt-3">Terms of Service</h1>
          <p className="mt-3 text-sm text-ink/50">Effective date: July 2026</p>
        </div>
      </section>
      <section className="py-16 px-6 max-w-3xl mx-auto flex flex-col gap-10">
        {sections.map((s) => (
          <div key={s.title}>
            <h2 className="font-serif text-lg text-navy mb-4">{s.title}</h2>
            <ul className="flex flex-col gap-3">
              {s.body.map((line) => (
                <li key={line} className="text-sm text-ink/65 leading-relaxed">
                  {line}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </>
  );
}
