import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — LexPilot",
  description:
    "How LexPilot collects, uses, encrypts, and protects uploaded contracts, legal documents, and account data.",
};

const sections = [
  {
    title: "1. What data we collect",
    body: [
      "Contracts and legal documents you upload for review, in the file format you provide them (PDF, Word, or plain text).",
      "The compliance questions you ask, including any jurisdiction, sector, or business details you provide to answer them.",
      "Account information: name, work email, company name, and country/state of operation.",
      "Usage data such as feature interactions and review history, used to improve the product and to show you your own past reviews.",
      "Payment and billing details for paid subscriptions, processed by our payment processor and not stored in full on our servers.",
    ],
  },
  {
    title: "2. Why we collect it",
    body: [
      "To perform clause-by-clause contract review and generate plain-English risk flags.",
      "To track compliance deadlines specific to your jurisdiction and sector.",
      "To generate draft templates (NDAs, service agreements, employment offers) based on your inputs.",
      "To operate, maintain, and improve the LexPilot service, including diagnosing errors and measuring feature usage.",
      "To communicate with you about your account, deadline reminders, and material changes to the service.",
    ],
  },
  {
    title: "3. How your documents are used — and not used",
    body: [
      "Uploaded contracts are processed to generate your review and are stored so you can retrieve past reviews.",
      "We do not use your uploaded documents to train shared or general-purpose models without your explicit, separate consent. Any use of anonymized clause patterns to improve risk detection across the product is opt-in and does not include your identifying business information.",
      "Documents are not sold, rented, or shared with advertisers or data brokers under any circumstances.",
    ],
  },
  {
    title: "4. How we store and protect data",
    body: [
      "Documents are encrypted both at rest and in transit using industry-standard encryption.",
      "Uploaded files are stored in access-controlled cloud storage (Amazon S3), with authentication handled through Amazon Cognito.",
      "Access to documents is restricted to the systems and personnel required to operate the service, and is logged for audit purposes.",
      "Regulatory and statute reference data used for retrieval-augmented answers is indexed separately from your personal documents (Amazon OpenSearch) and contains no client-identifying information.",
    ],
  },
  {
    title: "5. Data retention",
    body: [
      "Documents and review history are retained for as long as your account remains active, so you can reference past reviews and deadline history.",
      "You may request deletion of specific documents or your entire account at any time by contacting hello@lexpilot.ai. We will delete the underlying files and associated review data, subject to any legal retention obligations that may apply to us as a service provider.",
    ],
  },
  {
    title: "6. Data sharing",
    body: [
      "We do not sell or rent your documents or personal data to any third party.",
      "Where you use LexPilot through an accounting or law firm's enterprise account, your documents and reviews may be visible to that firm as part of the service they are providing you — this is disclosed to you at signup when applicable.",
      "We may share data with subprocessors strictly necessary to run the service (cloud infrastructure and payment processing providers), each bound by confidentiality and data protection obligations.",
    ],
  },
  {
    title: "7. Your rights",
    body: [
      "Depending on your jurisdiction, you may have the right to access, correct, export, or request deletion of your personal data and uploaded documents.",
      "Requests can be sent to hello@lexpilot.ai and will be handled within a reasonable timeframe, consistent with applicable law.",
    ],
  },
  {
    title: "8. Regulatory alignment",
    body: [
      "Our data handling practices are designed with reference to Nigeria's Data Protection Act (NDPA 2023), Kenya's Data Protection Act (2019), and South Africa's Protection of Personal Information Act (POPIA). As we expand to new jurisdictions, we will update this policy to reflect additional applicable requirements.",
    ],
  },
  {
    title: "9. Children's privacy",
    body: [
      "LexPilot is a business tool intended for use by adults operating or advising a business. It is not directed at, and should not be used by, individuals under 18.",
    ],
  },
  {
    title: "10. Changes to this policy",
    body: [
      "We will update this page when our data practices change materially and update the effective date below accordingly. Material changes will also be communicated to account holders by email.",
    ],
  },
  {
    title: "11. Contact",
    body: ["Questions about this policy can be sent to hello@lexpilot.ai."],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <section className="lp-section-alt py-16 px-6 border-b border-navy/10">
        <div className="max-w-3xl mx-auto">
          <span className="lp-eyebrow">Legal</span>
          <h1 className="font-serif text-3xl sm:text-4xl text-navy mt-3">Privacy Policy</h1>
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
