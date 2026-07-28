"use client";

import Link from "next/link";
import { ArrowRight, Check, ChefHat, House, PartyPopper } from "lucide-react";
import { FlowGuard } from "@/components/flow-guard";
import { PortalShell } from "@/components/portal-shell";
import { OptionalModules } from "@/components/optional-modules";
import { casinos, courses, students } from "@/data/demo-data";
import { formatCLP, formatLongDate } from "@/lib/format";
import { useDemo } from "@/store/demo-store";

export default function ConfirmationPage() {
  const { lastReservationIds, reservations, menuItems } = useDemo();
  const confirmed = reservations.filter((item) => lastReservationIds.includes(item.id));
  const student = students.find((item) => item.id === confirmed[0]?.studentId);

  if (confirmed.length === 0 || !student) {
    return <PortalShell step={4}><FlowGuard title="No hay una reserva reciente" description="Completa el pago simulado para ver su confirmación." /></PortalShell>;
  }

  const casino = casinos.find((item) => item.id === student.casinoId)!;
  const course = courses.find((item) => item.id === student.courseId)!;
  const total = confirmed.reduce((sum, item) => sum + item.amount, 0);
  const format = confirmed[0].mealFormat;

  return (
    <PortalShell step={4}>
      <div className="mx-auto max-w-3xl text-center">
        <div className="relative mx-auto grid size-24 place-items-center rounded-full bg-[var(--success)] text-[var(--paper)] shadow-[0_12px_28px_rgb(46_125_91_/_0.2)]">
          <Check size={45} strokeWidth={2.4} />
          <PartyPopper className="absolute -right-5 -top-2 text-[var(--terracotta)]" size={28} />
        </div>
        <span className="eyebrow mt-7">Reserva completada</span>
        <h1 className="display-font mt-3 text-[clamp(1.9rem,4vw,2.3rem)] font-medium leading-none tracking-[-0.05em]">Pago aprobado</h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
          La reserva de <strong className="text-[var(--ink)]">{student.name}</strong> ya está visible para Administración y Cocina.
        </p>

        <section className="surface mt-9 rounded-xl p-5 text-left sm:p-8" aria-label="Detalle de la reserva">
          <div className="flex flex-col gap-3 border-b border-[var(--line)] pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div><h2 className="mb-1 text-lg font-extrabold">{student.name}</h2><p className="mb-0 text-sm text-[var(--muted)]">{casino.name} · {course.name}</p></div>
            <div className="sm:text-right"><p className="mb-1 text-xs font-bold text-[var(--muted)]">Total pagado</p><strong className="text-xl tabular-nums">{formatCLP(total)}</strong></div>
          </div>
          <div className="my-5 rounded-xl bg-[var(--forest-soft)] p-4">
            <p className="mb-1 text-xs text-[var(--forest)]">Formato reservado</p>
            <strong>Menú {format === "full" ? "Full" : "Estándar"}</strong>
          </div>
          <ul className="grid gap-3 p-0 sm:grid-cols-2">
            {confirmed.map((reservation) => {
              const menu = menuItems.find((item) => item.id === reservation.menuItemId);
              return <li key={reservation.id} className="rounded-xl border border-[var(--line)] px-4 py-3 text-sm"><span className="flex items-center gap-2 font-bold"><Check size={16} className="text-[var(--forest)]" /> {formatLongDate(reservation.date)}</span><span className="mt-1 block pl-6 text-xs text-[var(--muted)]">{menu?.name}</span></li>;
            })}
          </ul>
        </section>

        <OptionalModules role="parent" />
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href={`/panel/${student.casinoId}`} className="btn-primary">Ver en Administración <ArrowRight size={18} /></Link>
          <Link href={`/panel/${student.casinoId}/cocina`} className="btn-secondary"><ChefHat size={18} /> Ver en Cocina</Link>
          <Link href="/" className="btn-quiet"><House size={18} /> Inicio</Link>
        </div>
      </div>
    </PortalShell>
  );
}