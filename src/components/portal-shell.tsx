"use client";

import { MapPin } from "lucide-react";
import { Brand, DemoBadge, DemoNotice } from "@/components/brand";
import { casinos } from "@/data/demo-data";
import { useDemo } from "@/store/demo-store";

const steps = ["Sede y estudiante", "Días y menú", "Pago", "Confirmación"];

export function PortalShell({
  step,
  children,
}: {
  step: number;
  children: React.ReactNode;
}) {
  const { selectedCasinoId } = useDemo();
  const casino = casinos.find((item) => item.id === selectedCasinoId)!;

  return (
    <div className="min-h-dvh pb-[max(2rem,env(safe-area-inset-bottom))]">
      <header className="border-b border-[var(--line)] bg-[var(--cream)] px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <Brand />
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 text-xs font-extrabold text-[var(--forest)] md:inline-flex">
              <MapPin size={15} /> {casino.name}
            </span>
            <DemoBadge />
          </div>
        </div>
      </header>
      <div className="border-b border-[var(--line)] bg-[var(--paper)] px-4 sm:px-6">
        <ol className="mx-auto flex max-w-3xl items-center justify-between py-3" aria-label="Progreso de reserva">
          {steps.map((label, index) => {
            const number = index + 1;
            const active = number === step;
            const completed = number < step;
            return (
              <li key={label} className="flex items-center gap-2 text-xs font-bold sm:text-sm" aria-current={active ? "step" : undefined}>
                <span className={`grid size-7 place-items-center rounded-full border text-[0.7rem] tabular-nums ${active ? "border-[var(--forest)] bg-[var(--forest)] text-[var(--paper)]" : completed ? "border-[var(--sage)] bg-[var(--forest-soft)] text-[var(--forest-dark)]" : "border-[var(--line)] text-[var(--muted)]"}`}>
                  {number}
                </span>
                <span className={`${active ? "text-[var(--ink)]" : "text-[var(--muted)]"} hidden sm:inline`}>{label}</span>
              </li>
            );
          })}
        </ol>
      </div>
      <main id="contenido-principal" className="page-enter mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {children}
      </main>
      <footer className="mx-auto mt-8 max-w-7xl border-t border-[var(--line)] px-4 pt-5 sm:px-6 lg:px-8">
        <DemoNotice />
      </footer>
    </div>
  );
}