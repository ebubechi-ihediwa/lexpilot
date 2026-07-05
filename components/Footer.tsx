import Link from "next/link";
import Logo from "./Logo";

const columns = [
  {
    title: "Product",
    links: [
      { href: "/#solution", label: "Contract Review" },
      { href: "/#features", label: "Features" },
      { href: "/#technology", label: "AI Technology" },
      { href: "/#roadmap", label: "Roadmap" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/#team", label: "Team" },
      { href: "/#market", label: "Market" },
      { href: "/#traction", label: "Traction" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Service" },
      { href: "/legal-disclaimer", label: "Legal Disclaimer" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-navy/10 px-6 py-16 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo />
            <p className="text-sm text-ink/60 mt-4 max-w-xs leading-relaxed">
              Contracts and compliance, in plain English. AI-assisted contract
              review and regulatory deadline tracking for small businesses
              across Africa.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <div className="text-sm font-semibold text-navy mb-4">{col.title}</div>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink/60 hover:text-navy transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-navy/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink/50">
          <p>&copy; 2026 LexPilot, Inc. All rights reserved.</p>
          <p className="max-w-2xl text-center sm:text-right">
            LexPilot is a decision-support tool and does not provide legal
            advice or replace a licensed attorney. See our{" "}
            <Link href="/legal-disclaimer" className="underline hover:text-navy">
              legal disclaimer
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
