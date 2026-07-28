import type { LucideIcon } from "lucide-react";

export function PanelHeader({ eyebrow, title, description, actions }: { eyebrow: string; title: string; description?: string; actions?: React.ReactNode }) {
  return <header className="mb-6 flex flex-col gap-4 border-b border-[var(--line)] pb-5 sm:flex-row sm:items-end sm:justify-between"><div><p className="eyebrow mb-2">{eyebrow}</p><h1 className="display-font mb-1 text-[clamp(1.75rem,3vw,1.9rem)] font-semibold leading-tight tracking-[-.025em]">{title}</h1>{description && <p className="mb-0 max-w-2xl text-sm text-[var(--muted)]">{description}</p>}</div>{actions && <div className="shrink-0">{actions}</div>}</header>;
}

export function MetricCard({ label, value, icon: Icon, tone = "forest", detail }: { label: string; value: string | number; icon: LucideIcon; tone?: "forest" | "terracotta" | "gold" | "neutral"; detail?: string }) {
  const tones = { forest: "bg-[var(--forest-soft)] text-[var(--forest)]", terracotta: "bg-[var(--terracotta-soft)] text-[var(--terracotta)]", gold: "bg-[#fff6e6] text-[#b7791f]", neutral: "bg-[#f7f9fc] text-[var(--muted)]" };
  return <article className="surface rounded-xl p-4"><div className="flex items-start justify-between gap-3"><div><p className="mb-1 text-[.7rem] font-bold uppercase tracking-[.08em] text-[var(--muted)]">{label}</p><strong className="display-font text-[1.75rem] font-semibold leading-none tabular-nums">{value}</strong>{detail && <p className="mt-2 mb-0 text-xs text-[var(--muted)]">{detail}</p>}</div><span className={`grid size-9 place-items-center rounded-lg ${tones[tone]}`}><Icon size={17} aria-hidden="true" /></span></div></article>;
}