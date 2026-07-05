import Link from "next/link";
import { Scale } from "lucide-react";

export default function Logo({ withWordmark = true }: { withWordmark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3 shrink-0">
      <div className="w-10 h-10 bg-navy flex items-center justify-center">
        <Scale className="w-5 h-5 text-gold" strokeWidth={1.75} />
      </div>
      {withWordmark && (
        <span className="font-serif text-xl tracking-tight text-navy hidden sm:block">
          LexPilot
        </span>
      )}
    </Link>
  );
}
