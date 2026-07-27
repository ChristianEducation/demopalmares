import Link from "next/link";
import { Building2 } from "lucide-react";

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 no-underline"
      aria-label="Plataforma Palmares, inicio"
    >
      <span className="grid size-10 place-items-center rounded-[0.65rem] bg-[var(--forest-dark)] text-[var(--paper)] shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5">
        <Building2 size={20} strokeWidth={1.9} aria-hidden="true" />
      </span>
      <span className="leading-none">
        <span className="display-font block text-[1.28rem] font-semibold tracking-[-0.025em] text-[var(--ink)]">
          Palmares
        </span>
        {!compact && (
          <span className="mt-1 block text-[0.58rem] font-extrabold uppercase tracking-[0.19em] text-[var(--muted)]">
            Plataforma de casinos
          </span>
        )}
      </span>
    </Link>
  );
}

export function DemoBadge() {
  return <span className="demo-badge">Demo referencial</span>;
}

export function DemoNotice({ inverse = false }: { inverse?: boolean }) {
  return (
    <p className={`mb-0 text-xs leading-relaxed ${inverse ? "text-[color:var(--paper)]/62" : "text-[var(--muted)]"}`}>
      Demo referencial. Los flujos y detalles definitivos se ajustan según la
      operación de cada casino.
    </p>
  );
}

