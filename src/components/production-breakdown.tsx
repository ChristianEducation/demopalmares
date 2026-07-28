"use client";

import { useMemo, useState } from "react";
import { BarChart3, Clock3, GraduationCap, UtensilsCrossed } from "lucide-react";
import { courses, students, turns } from "@/data/demo-data";
import { getTurnForCourse } from "@/lib/palmares-domain";
import type {
  CasinoCourseTurnRule,
  CasinoId,
  MenuItem,
  Reservation,
  TurnId,
} from "@/types";

type ViewMode = "general" | "turno" | "curso" | "opcion";

interface ProductionBreakdownProps {
  casinoId: CasinoId;
  reservations: Reservation[];
  menuItems: MenuItem[];
  rules: CasinoCourseTurnRule[];
  turnTimes: Record<TurnId, string>;
  title?: string;
  noun?: string;
  defaultMode?: ViewMode;
}

const modes: { id: ViewMode; label: string; icon: typeof BarChart3 }[] = [
  { id: "general", label: "General", icon: BarChart3 },
  { id: "turno", label: "Por turno", icon: Clock3 },
  { id: "curso", label: "Por curso", icon: GraduationCap },
  { id: "opcion", label: "Por opción", icon: UtensilsCrossed },
];

export function ProductionBreakdown({
  casinoId,
  reservations,
  menuItems,
  rules,
  turnTimes,
  title = "Consolidado operativo",
  noun = "almuerzos",
  defaultMode = "general",
}: ProductionBreakdownProps) {
  const [mode, setMode] = useState<ViewMode>(defaultMode);
  const enriched = useMemo(
    () =>
      reservations.flatMap((reservation) => {
        const student = students.find((item) => item.id === reservation.studentId);
        const menu = menuItems.find((item) => item.id === reservation.menuItemId);
        if (!student || !menu) return [];
        const assignment = getTurnForCourse(casinoId, student.courseId, rules, turnTimes);
        return [{ reservation, student, menu, assignment }];
      }),
    [casinoId, menuItems, reservations, rules, turnTimes],
  );

  const menuOptions = menuItems.filter(
    (menu, index, all) =>
      menu.casinoId === casinoId &&
      reservations.some((reservation) => reservation.date === menu.date) &&
      all.findIndex((item) => item.id === menu.id) === index,
  );
  const formatCount = (format: "full" | "estandar") =>
    reservations.filter((item) => item.mealFormat === format).length;
  const countByMenu = (menuId: string) =>
    reservations.filter((item) => item.menuItemId === menuId).length;
  const countByTurn = (turnId: TurnId) =>
    enriched.filter((item) => item.assignment.turn.id === turnId).length;

  return (
    <section className="surface mt-7 rounded-xl p-4 sm:p-6" aria-labelledby="breakdown-title">
      <div className="flex flex-col gap-4 border-b border-[var(--line)] pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow mb-2">Lectura flexible</p>
          <h2 id="breakdown-title" className="display-font mb-1 text-3xl font-semibold">{title}</h2>
          <p className="mb-0 text-sm text-[var(--muted)]">Cambia la vista sin perder el total ni las opciones de menú.</p>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Agrupar consolidado">
          {modes.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-xs font-extrabold transition-colors ${mode === item.id ? "bg-[var(--forest)] text-[var(--paper)]" : "bg-[var(--forest-soft)] text-[var(--forest-dark)]"}`}
                onClick={() => setMode(item.id)}
                aria-pressed={mode === item.id}
              >
                <Icon size={15} /> {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {mode === "general" && (
        <div className="page-enter mt-5 grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="grid grid-cols-3 gap-3">
            <SummaryNumber label="Total" value={reservations.length} />
            <SummaryNumber label="Full" value={formatCount("full")} />
            <SummaryNumber label="Estándar" value={formatCount("estandar")} />
          </div>
          <div className="divide-y divide-[var(--line)] rounded-xl border border-[var(--line)] px-4">
            {menuOptions.map((menu) => (
              <div key={menu.id} className="flex items-center justify-between gap-5 py-3">
                <div><p className="mb-0 text-sm font-extrabold">{menu.name}</p><p className="mb-0 mt-1 text-xs text-[var(--muted)]">{menu.category === "plato-fondo" ? "Plato de fondo" : "Hipocalórico"}</p></div>
                <strong className="display-font text-3xl tabular-nums">{countByMenu(menu.id)}</strong>
              </div>
            ))}
          </div>
        </div>
      )}

      {mode === "turno" && (
        <div className="page-enter mt-5 grid gap-4 lg:grid-cols-3">
          {turns.map((turn) => {
            const inTurn = enriched.filter((item) => item.assignment.turn.id === turn.id);
            return (
              <article key={turn.id} className="rounded-xl border border-[var(--line)] p-4">
                <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-3">
                  <div><h3 className="mb-1 font-extrabold">{turn.name}</h3><p className="mb-0 text-xs text-[var(--muted)]">{turnTimes[turn.id]}</p></div>
                  <strong className="display-font text-4xl tabular-nums">{countByTurn(turn.id)}</strong>
                </div>
                <div className="mt-3 grid gap-2">
                  {menuOptions.map((menu) => (
                    <div key={menu.id} className="flex justify-between gap-3 text-xs"><span className="min-w-0 truncate text-[var(--muted)]">{menu.name}</span><strong>{inTurn.filter((item) => item.menu.id === menu.id).length}</strong></div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {mode === "curso" && (
        <div className="page-enter mt-5 overflow-hidden rounded-xl border border-[var(--line)]">
          <div className="hidden grid-cols-[1fr_6rem_6rem_6rem] gap-4 bg-[oklch(96.5%_0.01_100)] px-4 py-3 text-[0.68rem] font-extrabold uppercase tracking-[0.08em] text-[var(--muted)] sm:grid">
            <span>Curso</span><span>Total</span><span>Fondo</span><span>Hipo</span>
          </div>
          {courses.map((course) => {
            const inCourse = enriched.filter((item) => item.student.courseId === course.id);
            if (inCourse.length === 0) return null;
            return (
              <div key={course.id} className="grid grid-cols-[1fr_auto] gap-3 border-t border-[var(--line)] px-4 py-3 first:border-0 sm:grid-cols-[1fr_6rem_6rem_6rem] sm:items-center">
                <strong className="text-sm">{course.name}</strong>
                <strong className="justify-self-end text-xl tabular-nums sm:justify-self-start">{inCourse.length}</strong>
                <span className="text-xs text-[var(--muted)] sm:text-sm">Fondo: <strong className="text-[var(--ink)]">{inCourse.filter((item) => item.menu.category === "plato-fondo").length}</strong></span>
                <span className="justify-self-end text-xs text-[var(--muted)] sm:justify-self-start sm:text-sm">Hipo: <strong className="text-[var(--ink)]">{inCourse.filter((item) => item.menu.category === "hipocalorico").length}</strong></span>
              </div>
            );
          })}
        </div>
      )}

      {mode === "opcion" && (
        <div className="page-enter mt-5 grid gap-4 md:grid-cols-2">
          {menuOptions.map((menu) => (
            <article key={menu.id} className="rounded-xl border border-[var(--line)] p-4">
              <div className="flex items-start justify-between gap-4">
                <div><p className="mb-1 text-xs font-extrabold uppercase tracking-[0.09em] text-[var(--forest)]">{menu.category === "plato-fondo" ? "Plato de fondo" : "Hipocalórico"}</p><h3 className="mb-0 leading-snug font-extrabold">{menu.name}</h3></div>
                <strong className="display-font text-4xl tabular-nums">{countByMenu(menu.id)}</strong>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[var(--line)] pt-3">
                {turns.map((turn) => (
                  <div key={turn.id}><span className="block text-[0.68rem] font-bold text-[var(--muted)]">{turn.name}</span><strong>{enriched.filter((item) => item.menu.id === menu.id && item.assignment.turn.id === turn.id).length}</strong></div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}

      <p className="mt-4 mb-0 text-xs font-bold text-[var(--muted)]">{reservations.length} {noun} incluidos en este consolidado.</p>
    </section>
  );
}

function SummaryNumber({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl bg-[var(--forest-soft)] p-3 sm:p-4">
      <span className="block text-xs font-bold text-[var(--forest)]">{label}</span>
      <strong className="display-font mt-1 block text-3xl tabular-nums sm:text-4xl">{value}</strong>
    </div>
  );
}
