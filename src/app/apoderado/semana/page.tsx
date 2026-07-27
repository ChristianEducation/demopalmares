"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  Minus,
  UtensilsCrossed,
} from "lucide-react";
import { FlowGuard } from "@/components/flow-guard";
import { PortalShell } from "@/components/portal-shell";
import {
  casinos,
  courses,
  menuServiceNotes,
  menuSourceDocuments,
  students,
} from "@/data/demo-data";
import { formatCLP, formatLongDate } from "@/lib/format";
import { isReservationOpen } from "@/lib/palmares-domain";
import { useDemo } from "@/store/demo-store";
import type { MealFormat } from "@/types";

const categoryLabel = {
  "plato-fondo": "Plato de fondo",
  hipocalorico: "Hipocalórico",
} as const;

export default function WeekSelectionPage() {
  const {
    selectedStudentId,
    selectedDates,
    selectedMenuByDate,
    selectedMealFormat,
    reservations,
    menuItems,
    configByCasino,
    selectMenuForDate,
    removeSelectedDate,
    setSelectedMealFormat,
  } = useDemo();
  const student = students.find((item) => item.id === selectedStudentId);

  if (!student) return <PortalShell step={2}><FlowGuard /></PortalShell>;

  const casino = casinos.find((item) => item.id === student.casinoId)!;
  const config = configByCasino[student.casinoId];
  const course = courses.find((item) => item.id === student.courseId)!;
  const siteMenuItems = menuItems.filter((item) => item.casinoId === student.casinoId);
  const dates = Array.from(new Set(siteMenuItems.map((item) => item.date))).sort();
  const unitPrice = selectedMealFormat === "full" ? config.price : config.standardPrice;
  const subtotal = selectedDates.length * unitPrice;
  const reservedDates = reservations
    .filter(
      (reservation) =>
        reservation.casinoId === student.casinoId &&
        reservation.studentId === student.id &&
        reservation.reservationStatus === "reservada",
    )
    .map((reservation) => reservation.date);
  const source = menuSourceDocuments[student.casinoId];

  return (
    <PortalShell step={2}>
      <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="eyebrow"><UtensilsCrossed size={15} /> {casino.name}</span>
          <h1 className="display-font mt-3 text-[clamp(2.7rem,5vw,4.4rem)] font-medium leading-none tracking-[-0.04em]">
            Elige formato, día y plato
          </h1>
          <p className="mt-4 mb-0 text-[var(--muted)]">
            <strong className="text-[var(--ink)]">{student.name}</strong> · {course.name}
          </p>
          <p className="mt-2 mb-0 text-xs font-bold text-[var(--forest)]">
            Fuente verificada: {source.sourceName}
          </p>
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--paper)] px-4 py-3">
          <Clock3 size={18} className="text-[var(--forest)]" />
          <div>
            <p className="mb-0 text-xs font-bold text-[var(--muted)]">Hora límite</p>
            <p className="mb-0 text-sm font-extrabold">{config.reservationCutoff}</p>
          </div>
        </div>
      </div>

      <fieldset className="surface mb-7 rounded-[1.35rem] p-4 sm:p-5">
        <legend className="px-2 text-sm font-extrabold">Formato del menú</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {([
            { id: "full", label: "Full", price: config.price },
            { id: "estandar", label: "Estándar", price: config.standardPrice },
          ] as { id: MealFormat; label: string; price: number }[]).map((format) => (
            <button
              key={format.id}
              type="button"
              className={`flex min-h-16 items-center justify-between rounded-xl border px-4 text-left transition-colors ${selectedMealFormat === format.id ? "border-[var(--forest)] bg-[var(--forest-soft)]" : "border-[var(--line)]"}`}
              onClick={() => setSelectedMealFormat(format.id)}
              aria-pressed={selectedMealFormat === format.id}
            >
              <span className="font-extrabold">Menú {format.label}</span>
              <strong className="tabular-nums">{formatCLP(format.price)}</strong>
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid items-start gap-7 xl:grid-cols-[1fr_21rem]">
        <section className="grid gap-4" aria-label="Días y opciones disponibles">
          {dates.map((date, index) => {
            const items = siteMenuItems.filter((item) => item.date === date && item.service);
            const selectedMenuId = selectedMenuByDate[date];
            const selected = selectedDates.includes(date);
            const alreadyReserved = reservedDates.includes(date);
            const open = isReservationOpen(date, config.reservationCutoff, config.reservationMode);
            const disabled = alreadyReserved || !open || items.length === 0;
            return (
              <article
                key={date}
                className={`rounded-[1.35rem] border p-5 transition-colors sm:p-6 ${selected ? "border-[var(--forest)] bg-[var(--forest-soft)]" : "border-[var(--line)] bg-[var(--paper)]"}`}
              >
                <div className="flex flex-col gap-3 border-b border-[color:var(--forest)]/10 pb-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="mb-1 text-xs font-extrabold uppercase tracking-[0.12em] text-[var(--terracotta)]">Día {index + 1}</p>
                    <h2 className="display-font mb-0 text-3xl font-semibold">{items[0]?.dayName}</h2>
                    <p className="mt-1 mb-0 text-sm text-[var(--muted)]">{formatLongDate(date).replace(`${items[0]?.dayName} `, "")}</p>
                  </div>
                  {selected && (
                    <button type="button" className="btn-quiet self-start sm:self-auto" onClick={() => removeSelectedDate(date)}>
                      <Minus size={17} /> Quitar día
                    </button>
                  )}
                </div>

                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {items.map((item) => {
                    const optionSelected = selectedMenuId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={`min-h-32 rounded-xl border p-4 text-left transition-colors ${optionSelected ? "border-[var(--forest)] bg-[var(--paper)] shadow-[var(--shadow-sm)]" : "border-[var(--line)] bg-[oklch(98%_0.006_100)] hover:border-[var(--sage)]"}`}
                        onClick={() => selectMenuForDate(date, item.id)}
                        aria-pressed={optionSelected}
                        disabled={disabled}
                      >
                        <span className="flex items-center justify-between gap-3 text-xs font-extrabold uppercase tracking-[0.1em] text-[var(--forest)]">
                          {categoryLabel[item.category]}
                          {optionSelected && <Check size={17} aria-label="Seleccionado" />}
                        </span>
                        <strong className="mt-3 block text-base leading-snug">{item.name}</strong>
                        <span className="mt-2 block text-xs leading-relaxed text-[var(--muted)]">{item.description}</span>
                      </button>
                    );
                  })}
                </div>
                {alreadyReserved && <p className="mt-4 mb-0 text-sm font-bold text-[var(--forest)]">Este día ya está reservado.</p>}
                {!open && <p className="mt-4 mb-0 text-sm font-bold text-[var(--terracotta)]">Reservas cerradas para hoy.</p>}
              </article>
            );
          })}

          <details className="rounded-xl border border-[var(--line)] bg-[var(--paper)] px-4 py-3 text-sm">
            <summary className="cursor-pointer font-extrabold">Condiciones informadas en el menú</summary>
            <ul className="mt-3 grid gap-2 pl-5 text-[var(--muted)]">
              {menuServiceNotes.map((note) => <li key={note}>{note}</li>)}
            </ul>
          </details>
        </section>

        <aside className="surface rounded-[1.5rem] p-5 xl:sticky xl:top-5" aria-label="Resumen de la reserva">
          <p className="eyebrow mb-3">Resumen</p>
          <h2 className="display-font mb-1 text-2xl font-semibold">{student.name}</h2>
          <p className="text-sm text-[var(--muted)]">{casino.name} · {course.name}</p>
          <div className="rounded-xl bg-[var(--forest-soft)] p-3 text-sm">
            <span className="block text-xs text-[var(--forest)]">Formato elegido</span>
            <strong>Menú {selectedMealFormat === "full" ? "Full" : "Estándar"} · {formatCLP(unitPrice)}</strong>
          </div>
          <div className="my-5 border-y border-[var(--line)] py-4">
            {selectedDates.length === 0 ? (
              <p className="mb-0 text-sm leading-relaxed text-[var(--muted)]">Elige un plato en uno o más días para continuar.</p>
            ) : (
              <ul className="grid gap-3 p-0 text-sm">
                {selectedDates.map((date) => {
                  const menu = menuItems.find((item) => item.id === selectedMenuByDate[date]);
                  return (
                    <li key={date} className="border-b border-[var(--line)] pb-2 last:border-0 last:pb-0">
                      <span className="flex justify-between gap-3"><strong>{formatLongDate(date)}</strong><span>{formatCLP(unitPrice)}</span></span>
                      <span className="mt-1 block text-xs text-[var(--muted)]">{menu?.name}</span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
          <div className="flex items-end justify-between gap-3">
            <div><p className="mb-1 text-xs font-bold text-[var(--muted)]">{selectedDates.length} almuerzos</p><strong>Total</strong></div>
            <strong className="display-font text-3xl font-semibold tabular-nums">{formatCLP(subtotal)}</strong>
          </div>
          {selectedDates.length > 0 ? (
            <Link href="/apoderado/pago" className="btn-primary mt-5 w-full">Continuar al pago <ArrowRight size={18} /></Link>
          ) : (
            <button type="button" className="btn-primary mt-5 w-full" disabled>Selecciona un plato</button>
          )}
          <Link href="/apoderado" className="btn-quiet mt-2 w-full"><ArrowLeft size={17} /> Cambiar estudiante o sede</Link>
        </aside>
      </div>
    </PortalShell>
  );
}