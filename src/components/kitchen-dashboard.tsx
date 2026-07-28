"use client";

import { useEffect, useMemo, useState } from "react";
import { ChefHat, Clock3, Layers3, Search, UtensilsCrossed } from "lucide-react";
import { MetricCard, PanelHeader } from "@/components/panel-ui";
import { ProductionBreakdown } from "@/components/production-breakdown";
import { OptionalModules } from "@/components/optional-modules";
import { casinos, courses, DEMO_OPERATION_DATE, students, turns } from "@/data/demo-data";
import { formatLongDate, matchesSearch } from "@/lib/format";
import { getCourseName, getTurnForCourse } from "@/lib/palmares-domain";
import { useDemo } from "@/store/demo-store";
import type { CasinoId, MealFormat, TurnId } from "@/types";

export function KitchenDashboard({ casinoId }: { casinoId: CasinoId }) {
  const { reservations, menuItems, configByCasino, rules, selectCasino } = useDemo();
  const [date, setDate] = useState(DEMO_OPERATION_DATE);
  const [search, setSearch] = useState("");
  const [turnFilter, setTurnFilter] = useState<TurnId | "all">("all");
  const [courseFilter, setCourseFilter] = useState("all");
  const [menuFilter, setMenuFilter] = useState("all");
  const [formatFilter, setFormatFilter] = useState<MealFormat | "all">("all");

  useEffect(() => selectCasino(casinoId), [casinoId, selectCasino]);

  const casino = casinos.find((item) => item.id === casinoId)!;
  const config = configByCasino[casinoId];
  const siteMenuItems = menuItems.filter((item) => item.casinoId === casinoId);
  const dates = Array.from(new Set(siteMenuItems.map((item) => item.date))).sort();
  const menusForDate = siteMenuItems.filter((item) => item.date === date);
  const production = reservations.filter(
    (item) =>
      item.casinoId === casinoId &&
      item.date === date &&
      item.paymentStatus === "confirmado" &&
      item.reservationStatus === "reservada",
  );

  const turnTotals = turns.map((turn) => ({
    ...turn,
    time: config.turnTimes[turn.id],
    count: production.filter((reservation) => {
      const student = students.find((item) => item.id === reservation.studentId);
      return student
        ? getTurnForCourse(casinoId, student.courseId, rules, config.turnTimes).turn.id === turn.id
        : false;
    }).length,
  }));

  const filtered = useMemo(
    () =>
      production.filter((reservation) => {
        const student = students.find((item) => item.id === reservation.studentId);
        if (!student) return false;
        const assignment = getTurnForCourse(casinoId, student.courseId, rules, config.turnTimes);
        return (
          matchesSearch(`${student.name} ${getCourseName(student.courseId)}`, search) &&
          (turnFilter === "all" || assignment.turn.id === turnFilter) &&
          (courseFilter === "all" || student.courseId === courseFilter) &&
          (menuFilter === "all" || reservation.menuItemId === menuFilter) &&
          (formatFilter === "all" || reservation.mealFormat === formatFilter)
        );
      }),
    [casinoId, config.turnTimes, courseFilter, formatFilter, menuFilter, production, rules, search, turnFilter],
  );

  return (
    <>
      <PanelHeader
        eyebrow={`Cocina · ${casino.name}`}
        title="Producción de hoy"
        description="Cantidades confirmadas con vistas generales y desgloses por turno, curso y opción."
        actions={
          <label className="grid gap-1"><span className="text-xs font-extrabold text-[var(--muted)]">Día de producción</span><select className="field min-w-52" value={date} onChange={(event) => { setDate(event.target.value); setMenuFilter("all"); }}>{dates.map((item) => <option key={item} value={item}>{formatLongDate(item)}</option>)}</select></label>
        }
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Resumen de producción">
        <MetricCard label="Total general" value={production.length} icon={ChefHat} detail="Pagos confirmados" />
        {turnTotals.map((turn, index) => (
          <MetricCard key={turn.id} label={`${turn.name} · ${turn.time}`} value={turn.count} icon={index === 0 ? Clock3 : index === 1 ? UtensilsCrossed : Layers3} tone={index === 2 ? "terracotta" : "forest"} detail={index === 0 ? "Primer servicio" : index === 1 ? "Segundo servicio" : "Tercer servicio"} />
        ))}
      </section>

      <ProductionBreakdown
        casinoId={casinoId}
        reservations={production}
        menuItems={menusForDate}
        rules={rules}
        turnTimes={config.turnTimes}
        title="Producción por turno"
        defaultMode="turno"
      />

      <section className="surface mt-7 rounded-xl p-4 sm:p-6" aria-label="Filtros de producción">
        <label className="relative block"><span className="sr-only">Buscar alumno o curso</span><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--forest)]" size={20} /><input className="field !pl-11" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar alumno o curso..." /></label>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <label><span className="sr-only">Turno</span><select className="field" value={turnFilter} onChange={(event) => setTurnFilter(event.target.value as TurnId | "all")}><option value="all">Todos los turnos</option>{turns.map((turn) => <option key={turn.id} value={turn.id}>{turn.name} · {config.turnTimes[turn.id]}</option>)}</select></label>
          <label><span className="sr-only">Curso</span><select className="field" value={courseFilter} onChange={(event) => setCourseFilter(event.target.value)}><option value="all">Todos los cursos</option>{courses.map((course) => <option key={course.id} value={course.id}>{course.name}</option>)}</select></label>
          <label><span className="sr-only">Opción</span><select className="field" value={menuFilter} onChange={(event) => setMenuFilter(event.target.value)}><option value="all">Todas las opciones</option>{menusForDate.map((menu) => <option key={menu.id} value={menu.id}>{menu.name}</option>)}</select></label>
          <label><span className="sr-only">Formato</span><select className="field" value={formatFilter} onChange={(event) => setFormatFilter(event.target.value as MealFormat | "all")}><option value="all">Todos los formatos</option><option value="full">Full</option><option value="estandar">Estándar</option></select></label>
        </div>
      </section>

      <OptionalModules role="kitchen" />

      <section className="mt-5">
        <div className="mb-3 flex items-center justify-between px-1"><p className="mb-0 text-sm font-bold text-[var(--muted)]">{filtered.length} almuerzos a preparar</p><p className="mb-0 hidden text-xs text-[var(--muted)] sm:block">Sin información financiera</p></div>
        <div className="surface overflow-hidden rounded-lg">
          <div className="hidden grid-cols-[minmax(12rem,1.2fr)_7rem_7rem_7rem_minmax(12rem,1fr)_7rem] gap-4 border-b border-[var(--line)] bg-[oklch(96.5%_0.01_100)] px-5 py-3 text-[0.66rem] font-extrabold uppercase tracking-[0.09em] text-[var(--muted)] lg:grid"><span>Alumno</span><span>Curso</span><span>Turno</span><span>Horario</span><span>Menú</span><span>Formato</span></div>
          {filtered.length === 0 ? (
            <div className="p-10 text-center"><ChefHat className="mx-auto text-[var(--sage)]" size={36} /><h2 className="display-font mt-4 mb-2 text-2xl font-semibold">Sin producción para estos filtros</h2><p className="mb-0 text-sm text-[var(--muted)]">Selecciona otro día o cambia los filtros.</p></div>
          ) : filtered.map((reservation) => {
            const student = students.find((item) => item.id === reservation.studentId)!;
            const menu = menuItems.find((item) => item.id === reservation.menuItemId);
            const assignment = getTurnForCourse(casinoId, student.courseId, rules, config.turnTimes);
            return (
              <article key={reservation.id} className="grid grid-cols-[1fr_auto] gap-3 border-b border-[var(--line)] px-4 py-4 last:border-0 lg:grid-cols-[minmax(12rem,1.2fr)_7rem_7rem_7rem_minmax(12rem,1fr)_7rem] lg:items-center lg:px-5">
                <div className="min-w-0"><h2 className="mb-0 truncate text-sm font-extrabold">{student.name}</h2><p className="mb-0 mt-1 text-xs text-[var(--muted)] lg:hidden">{getCourseName(student.courseId)} · {assignment.turn.name}</p></div>
                <strong className="row-start-1 text-sm tabular-nums text-[var(--forest)] lg:col-start-4">{assignment.time}</strong>
                <p className="mb-0 hidden text-sm lg:block">{getCourseName(student.courseId)}</p><p className="mb-0 hidden text-sm font-bold lg:block">{assignment.turn.name}</p><p className="col-span-2 mb-0 text-xs text-[var(--muted)] lg:col-span-1 lg:text-sm">{menu?.name}</p><span className="hidden text-xs font-extrabold lg:block">{reservation.mealFormat === "estandar" ? "Estándar" : "Full"}</span>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}