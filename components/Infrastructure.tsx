import { Cloud, Cpu } from "lucide-react";

const aws = [
  {
    name: "Amazon Bedrock",
    body: "Serves as the core large language model for clause extraction, risk explanation, and natural-language compliance queries.",
  },
  {
    name: "Amazon S3",
    body: "Encrypted storage for every uploaded contract and generated document, with strict access controls per account.",
  },
  {
    name: "Amazon OpenSearch",
    body: "Powers retrieval over indexed regulation and statute text, the grounding layer behind LexPilot's RAG pipeline.",
  },
  {
    name: "AWS Lambda",
    body: "Runs the deadline-reminder engine, checking jurisdiction calendars and dispatching notifications on schedule.",
  },
  {
    name: "Amazon Cognito",
    body: "Handles user authentication and account access control across the LexPilot web application.",
  },
];

const nvidia = [
  {
    name: "NVIDIA Triton Inference Server",
    body: "Serves the fine-tuned legal-domain LLM in production, managing request batching and model versioning.",
  },
  {
    name: "TensorRT-LLM",
    body: "Optimizes inference latency and cost for the legal-domain model, so contract review returns results in seconds.",
  },
  {
    name: "GPU-accelerated vector search",
    body: "Speeds up the similarity search over regulation and statute embeddings that underpins the RAG retrieval step.",
  },
];

export default function Infrastructure() {
  return (
    <section className="lp-section-alt py-24 px-6 border-b border-navy/10">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <span className="lp-eyebrow">Infrastructure</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-navy mt-3 leading-tight">
            Enterprise-grade cloud and GPU infrastructure underneath.
          </h2>
          <p className="mt-5 text-ink/70 leading-relaxed">
            LexPilot is built on established cloud and accelerated-computing
            platforms, chosen for security, auditability, and inference
            performance at the scale a growing SME base demands.
          </p>
        </div>

        <div className="mt-16 grid lg:grid-cols-2 gap-px bg-navy/10">
          <div className="bg-white p-8">
            <div className="flex items-center gap-3 mb-6">
              <Cloud className="w-6 h-6 text-navy" strokeWidth={1.5} />
              <h3 className="font-serif text-xl text-navy">How We Use AWS</h3>
            </div>
            <div className="flex flex-col gap-6">
              {aws.map((item) => (
                <div key={item.name} className="border-t border-navy/10 pt-4 first:border-t-0 first:pt-0">
                  <div className="text-sm font-semibold text-navy mb-1.5">{item.name}</div>
                  <p className="text-sm text-ink/65 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-8">
            <div className="flex items-center gap-3 mb-6">
              <Cpu className="w-6 h-6 text-navy" strokeWidth={1.5} />
              <h3 className="font-serif text-xl text-navy">How We Use NVIDIA</h3>
            </div>
            <div className="flex flex-col gap-6">
              {nvidia.map((item) => (
                <div key={item.name} className="border-t border-navy/10 pt-4 first:border-t-0 first:pt-0">
                  <div className="text-sm font-semibold text-navy mb-1.5">{item.name}</div>
                  <p className="text-sm text-ink/65 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
