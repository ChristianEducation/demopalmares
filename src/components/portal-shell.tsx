"use client";

import { MapPin } from "lucide-react";
import { Brand, DemoBadge, DemoNotice } from "@/components/brand";
import { casinos } from "@/data/demo-data";
import { useDemo } from "@/store/demo-store";

const steps = ["Alumno", "Días", "Pago", "Listo"];
export function PortalShell({ step, children }: { step: number; children: React.ReactNode }) {
  const { selectedCasinoId } = useDemo(); const casino = casinos.find((item) => item.id === selectedCasinoId)!;
  return <div className="min-h-dvh pb-[max(1.5rem,env(safe-area-inset-bottom))]"><header className="border-b border-[var(--line)] bg-[var(--paper)] px-4 py-3"><div className="mx-auto flex max-w-3xl items-center justify-between gap-3"><div><Brand compact /><span className="mt-1 block text-xs font-semibold text-[var(--muted)]">Reserva de almuerzo</span></div><div className="flex items-center gap-2"><span className="hidden items-center gap-1 text-xs font-bold text-[var(--forest)] sm:inline-flex"><MapPin size={14} /> {casino.shortName}</span><DemoBadge /></div></div></header><ol className="mx-auto flex max-w-3xl items-center justify-between px-5 py-3" aria-label="Progreso de reserva">{steps.map((label, index) => { const current = index + 1; return <li key={label} className={`flex items-center gap-2 text-xs font-semibold ${current <= step ? "text-[var(--forest)]" : "text-[var(--muted)]"}`} aria-current={current === step ? "step" : undefined}><span className={`h-1.5 w-6 rounded-full ${current <= step ? "bg-[var(--forest)]" : "bg-[var(--line)]"}`} /><span className="hidden sm:inline">{label}</span></li>; })}</ol><main id="contenido-principal" className="page-enter mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8">{children}</main><footer className="mx-auto max-w-3xl border-t border-[var(--line)] px-4 pt-4 sm:px-6"><DemoNotice /></footer></div>;
}