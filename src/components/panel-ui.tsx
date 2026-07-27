import type { LucideIcon } from "lucide-react";

export function PanelHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="eyebrow mb-3">{eyebrow}</p>
        <h1 className="display-font mb-2 text-[clamp(2.5rem,5vw,4rem)] font-medium leading-none tracking-[-0.04em]">{title}</h1>
        {description && <p className="mb-0 max-w-2xl text-[var(--muted)]">{description}</p>}
      </div>
      {actions && <div className="shrink-0">{actions}</div>}
    </header>
  );
}

export function MetricCard({
  label,
  value,
  icon: Icon,
  tone = "forest",
  detail,
}: {
  label: string;
  value: string | number;
  icon: LucideIcon;
  tone?: "forest" | "terracotta" | "gold" | "neutral";
  detail?: string;
}) {
  const tones = {
    forest: "bg-[var(--forest-soft)] text-[var(--forest)]",
    terracotta: "bg-[var(--terracotta-soft)] text-[var(--terracotta)]",
    gold: "bg-[oklch(94%_0.045_78)] text-[oklch(47%_0.09_78)]",
    neutral: "bg-[oklch(94%_0.014_110)] text-[var(--muted)]",
  };
  return (
    <article className="surface rounded-[1.3rem] p-5">
      <div className="flex items-start justify-between gap-4">
        <div><p className="mb-2 text-xs font-extrabold uppercase tracking-[0.1em] text-[var(--muted)]">{label}</p><strong className="display-font text-[2.35rem] font-semibold leading-none tabular-nums">{value}</strong>{detail && <p className="mt-2 mb-0 text-xs text-[var(--muted)]">{detail}</p>}</div>
        <span className={`grid size-10 place-items-center rounded-xl ${tones[tone]}`}><Icon size={19} aria-hidden="true" /></span>
      </div>
    </article>
  );
}
