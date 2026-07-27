"use client";

import Link from "next/link";
import { ArrowRight, Building2, Clock3, Layers3, UtensilsCrossed } from "lucide-react";
import { PanelHeader } from "@/components/panel-ui";
import { casinos, DEMO_OPERATION_DATE } from "@/data/demo-data";
import { getTurnForCourse } from "@/lib/palmares-domain";
import { useDemo } from "@/store/demo-store";

export default function CasinosPage() {
  const { reservations, configByCasino, rules, selectCasino } = useDemo();

  return (
    <>
      <PanelHeader
        eyebrow="Plataforma Palmares"
        title="Mis casinos"
        description="Una misma estructura de trabajo para administrar cada operación con su propia configuración."
      />
      <section className="grid gap-6 xl:grid-cols-2" aria-label="Casinos disponibles">
        {casinos.map((casino, casinoIndex) => {
          const today = reservations.filter(
            (item) =>
              item.casinoId === casino.id &&
              item.date === DEMO_OPERATION_DATE &&
              item.reservationStatus === "reservada",
          );
          const fifthGrade = getTurnForCourse(
            casino.id,
            "5-basico",
            rules,
            configByCasino[casino.id].turnTimes,
          );
          return (
            <article key={casino.id} className="surface overflow-hidden rounded-[1.6rem]">
              <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] p-6 sm:p-8">
                <div>
                  <span className={`mb-5 grid size-12 place-items-center rounded-xl ${casinoIndex === 0 ? "bg-[var(--forest)] text-[var(--paper)]" : "bg-[var(--terracotta-soft)] text-[var(--terracotta)]"}`}>
                    <Building2 size={23} />
                  </span>
                  <p className="eyebrow mb-2">Operación disponible</p>
                  <h2 className="display-font mb-2 text-4xl font-semibold tracking-tight">{casino.name}</h2>
                  <p className="mb-0 text-sm text-[var(--muted)]">{casino.description}</p>
                </div>
                <span className="rounded-full bg-[var(--forest-soft)] px-3 py-1 text-xs font-extrabold text-[var(--forest)]">Activa en demo</span>
              </div>
              <div className="grid grid-cols-2 divide-x divide-[var(--line)] border-b border-[var(--line)]">
                <div className="p-5 sm:p-6">
                  <p className="mb-2 flex items-center gap-2 text-xs font-bold text-[var(--muted)]"><UtensilsCrossed size={15} /> Reservas de hoy</p>
                  <strong className="display-font text-3xl tabular-nums">{today.length}</strong>
                </div>
                <div className="p-5 sm:p-6">
                  <p className="mb-2 flex items-center gap-2 text-xs font-bold text-[var(--muted)]"><Clock3 size={15} /> 5° básico</p>
                  <strong className="text-sm">{fifthGrade.turn.name} · {fifthGrade.time}</strong>
                </div>
              </div>
              <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <div className="flex items-center gap-3 text-sm text-[var(--muted)]"><Layers3 size={18} className="text-[var(--forest)]" /> 3 turnos · 10 cursos</div>
                <Link
                  href={`/panel/${casino.id}`}
                  className="btn-primary"
                  onClick={() => selectCasino(casino.id)}
                >
                  Ver operación <ArrowRight size={18} />
                </Link>
              </div>
            </article>
          );
        })}
      </section>
      <aside className="mt-7 border-t border-[var(--line)] pt-5 text-sm leading-relaxed text-[var(--muted)]">
        Cambiar de casino conserva el mismo dashboard y modifica únicamente el contexto, los datos y las reglas de curso a turno.
      </aside>
    </>
  );
}

