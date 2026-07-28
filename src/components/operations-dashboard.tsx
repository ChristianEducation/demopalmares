"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock3,
  Plus,
  Search,
  SlidersHorizontal,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { MetricCard, PanelHeader } from "@/components/panel-ui";
import { ProductionBreakdown } from "@/components/production-breakdown";
import { OptionalModules } from "@/components/optional-modules";
import {
  casinos,
  courses,
  DEMO_OPERATION_DATE,
  students,
  turns,
} from "@/data/demo-data";
import { formatLongDate, matchesSearch } from "@/lib/format";
import { getCourseName, getTurnForCourse, isReservationOpen } from "@/lib/palmares-domain";
import { useDemo } from "@/store/demo-store";
import type { CasinoId, MealFormat, PaymentStatus, TurnId } from "@/types";

export function OperationsDashboard({ casinoId }: { casinoId: CasinoId }) {
  const {
    reservations,
    menuItems,
    configByCasino,
    rules,
    selectCasino,
    addManualReservation,
  } = useDemo();
  const [search, setSearch] = useState("");
  const [courseFilter, setCourseFilter] = useState("all");
  const [turnFilter, setTurnFilter] = useState<TurnId | "all">("all");
  const [menuFilter, setMenuFilter] = useState("all");
  const [formatFilter, setFormatFilter] = useState<MealFormat | "all">("all");
  const [manualOpen, setManualOpen] = useState(false);
  const [manualCourseId, setManualCourseId] = useState("");
  const [manualStudentId, setManualStudentId] = useState("");
  const [manualDate, setManualDate] = useState(DEMO_OPERATION_DATE);
  const [manualMenuId, setManualMenuId] = useState("");
  const [manualFormat, setManualFormat] = useState<MealFormat>("full");
  const [manualPayment, setManualPayment] = useState<PaymentStatus>("confirmado");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => selectCasino(casinoId), [casinoId, selectCasino]);
  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => setMessage(""), 3500);
    return () => window.clearTimeout(timer);
  }, [message]);

  const casino = casinos.find((item) => item.id === casinoId)!;
  const config = configByCasino[casinoId];
  const siteMenuItems = menuItems.filter((item) => item.casinoId === casinoId);
  const todayMenus = siteMenuItems.filter((item) => item.date === DEMO_OPERATION_DATE);
  const today = reservations.filter(
    (item) =>
      item.casinoId === casinoId &&
      item.date === DEMO_OPERATION_DATE &&
      item.reservationStatus === "reservada",
  );
  const confirmed = today.filter((item) => item.paymentStatus === "confirmado");
  const open = isReservationOpen(
    DEMO_OPERATION_DATE,
    config.reservationCutoff,
    config.reservationMode,
  );

  const byTurn = turns.map((turn) => ({
    ...turn,
    time: config.turnTimes[turn.id],
    count: today.filter((reservation) => {
      const student = students.find((item) => item.id === reservation.studentId);
      return student
        ? getTurnForCourse(casinoId, student.courseId, rules, config.turnTimes).turn.id === turn.id
        : false;
    }).length,
  }));

  const filtered = useMemo(
    () =>
      today.filter((reservation) => {
        const student = students.find((item) => item.id === reservation.studentId);
        if (!student) return false;
        const assignment = getTurnForCourse(casinoId, student.courseId, rules, config.turnTimes);
        return (
          matchesSearch(`${student.name} ${getCourseName(student.courseId)}`, search) &&
          (courseFilter === "all" || student.courseId === courseFilter) &&
          (turnFilter === "all" || assignment.turn.id === turnFilter) &&
          (menuFilter === "all" || reservation.menuItemId === menuFilter) &&
          (formatFilter === "all" || reservation.mealFormat === formatFilter)
        );
      }),
    [casinoId, config.turnTimes, courseFilter, formatFilter, menuFilter, rules, search, today, turnFilter],
  );

  const manualStudents = students.filter(
    (item) => item.casinoId === casinoId && item.courseId === manualCourseId,
  );
  const manualMenus = siteMenuItems.filter((item) => item.date === manualDate && item.service);
  const manualDates = Array.from(new Set(siteMenuItems.map((item) => item.date))).sort();
  const manualAssignment = manualCourseId
    ? getTurnForCourse(casinoId, manualCourseId, rules, config.turnTimes)
    : null;

  const toggleManual = () => {
    setManualOpen((value) => !value);
    if (!manualMenuId) setManualMenuId(manualMenus[0]?.id ?? "");
  };

  const submitManual = () => {
    setError("");
    if (!manualCourseId || !manualStudentId || !manualDate || !manualMenuId) {
      setError("Completa curso, estudiante, día y menú para agregar la reserva.");
      return;
    }
    try {
      const reservation = addManualReservation({
        casinoId,
        studentId: manualStudentId,
        date: manualDate,
        menuItemId: manualMenuId,
        mealFormat: manualFormat,
        paymentStatus: manualPayment,
      });
      const student = students.find((item) => item.id === reservation.studentId)!;
      setMessage(`Reserva manual agregada para ${student.name}.`);
      setManualOpen(false);
      setManualCourseId("");
      setManualStudentId("");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "No se pudo agregar la reserva.");
    }
  };

  return (
    <>
      <PanelHeader
        eyebrow="Administración · Operación seleccionada"
        title={casino.name}
        description="Reservas y producción consolidadas con lectura general, por turno, curso y opción."
        actions={
          <button type="button" className="btn-primary" onClick={toggleManual} aria-expanded={manualOpen}>
            {manualOpen ? <X size={18} /> : <Plus size={18} />} {manualOpen ? "Cerrar formulario" : "Agregar reserva manual"}
          </button>
        }
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Resumen operativo">
        <MetricCard label="Reservas del día" value={today.length} icon={UtensilsCrossed} detail={formatLongDate(DEMO_OPERATION_DATE)} />
        <MetricCard label="Pagos confirmados" value={confirmed.length} icon={CheckCircle2} tone="forest" detail={`${today.length - confirmed.length} pendientes`} />
        <MetricCard label="Hora límite" value={config.reservationCutoff} icon={Clock3} tone="gold" detail="Informada en el menú" />
        <MetricCard label="Estado online" value={open ? "Abiertas" : "Cerradas"} icon={SlidersHorizontal} tone={open ? "forest" : "terracotta"} detail={config.reservationMode === "automatico" ? "Según hora de Santiago" : "Forzado para la demo"} />
      </section>

      <section className="mt-5 grid gap-3 md:grid-cols-3" aria-label="Totales por turno">
        {byTurn.map((turn) => (
          <article key={turn.id} className="surface flex items-center justify-between rounded-lg p-5">
            <div><p className="mb-1 text-sm font-extrabold">{turn.name}</p><p className="mb-0 text-xs text-[var(--muted)]">{turn.time}</p></div>
            <strong className="display-font text-4xl tabular-nums">{turn.count}</strong>
          </article>
        ))}
      </section>

      <ProductionBreakdown
        casinoId={casinoId}
        reservations={today}
        menuItems={todayMenus}
        rules={rules}
        turnTimes={config.turnTimes}
        title="Consolidado de reservas"
        noun="reservas"
      />

      {manualOpen && (
        <section className="surface page-enter mt-7 rounded-xl p-5 sm:p-7" aria-labelledby="manual-title">
          <div className="mb-6"><p className="eyebrow mb-2">Excepción autorizada</p><h2 id="manual-title" className="display-font mb-1 text-3xl font-semibold">Nueva reserva manual</h2><p className="mb-0 text-sm text-[var(--muted)]">La opción elegida se incorpora al consolidado de Administración y Cocina.</p></div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <label className="grid gap-2"><span className="text-sm font-extrabold">Curso</span><select className="field" value={manualCourseId} onChange={(event) => { setManualCourseId(event.target.value); setManualStudentId(""); }}><option value="">Selecciona curso</option>{courses.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
            <label className="grid gap-2"><span className="text-sm font-extrabold">Estudiante</span><select className="field" value={manualStudentId} disabled={!manualCourseId} onChange={(event) => setManualStudentId(event.target.value)}><option value="">Selecciona estudiante</option>{manualStudents.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
            <label className="grid gap-2"><span className="text-sm font-extrabold">Día</span><select className="field" value={manualDate} onChange={(event) => { const date = event.target.value; setManualDate(date); setManualMenuId(siteMenuItems.find((item) => item.date === date)?.id ?? ""); }}>{manualDates.map((date) => <option key={date} value={date}>{formatLongDate(date)}</option>)}</select></label>
            <label className="grid gap-2"><span className="text-sm font-extrabold">Opción de menú</span><select className="field" value={manualMenuId} onChange={(event) => setManualMenuId(event.target.value)}>{manualMenus.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
            <label className="grid gap-2"><span className="text-sm font-extrabold">Formato</span><select className="field" value={manualFormat} onChange={(event) => setManualFormat(event.target.value as MealFormat)}><option value="full">Full</option><option value="estandar">Estándar</option></select></label>
            <label className="grid gap-2"><span className="text-sm font-extrabold">Pago</span><select className="field" value={manualPayment} onChange={(event) => setManualPayment(event.target.value as PaymentStatus)}><option value="confirmado">Confirmado</option><option value="pendiente">Pendiente</option></select></label>
          </div>
          {manualAssignment && <div className="mt-5 flex flex-wrap gap-3 rounded-xl bg-[var(--forest-soft)] px-4 py-3 text-sm"><span className="font-bold">Asignación operativa:</span><span>{manualAssignment.turn.name}</span><span aria-hidden="true">·</span><span>{manualAssignment.time}</span></div>}
          {error && <p className="mt-4 rounded-xl bg-[var(--terracotta-soft)] p-3 text-sm font-bold text-[var(--terracotta)]" role="alert">{error}</p>}
          <div className="mt-5 flex justify-end"><button type="button" className="btn-primary" onClick={submitManual}><Plus size={18} /> Agregar reserva manual</button></div>
        </section>
      )}

      <section className="surface mt-7 rounded-xl p-4 sm:p-6" aria-label="Filtros de reservas">
        <label className="relative block"><span className="sr-only">Buscar alumno o curso</span><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--forest)]" size={20} /><input className="field !pl-11" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar alumno o curso..." /></label>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <label><span className="sr-only">Curso</span><select className="field" value={courseFilter} onChange={(event) => setCourseFilter(event.target.value)}><option value="all">Todos los cursos</option>{courses.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
          <label><span className="sr-only">Turno</span><select className="field" value={turnFilter} onChange={(event) => setTurnFilter(event.target.value as TurnId | "all")}><option value="all">Todos los turnos</option>{turns.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
          <label><span className="sr-only">Opción de menú</span><select className="field" value={menuFilter} onChange={(event) => setMenuFilter(event.target.value)}><option value="all">Todas las opciones</option>{todayMenus.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
          <label><span className="sr-only">Formato</span><select className="field" value={formatFilter} onChange={(event) => setFormatFilter(event.target.value as MealFormat | "all")}><option value="all">Todos los formatos</option><option value="full">Full</option><option value="estandar">Estándar</option></select></label>
        </div>
      </section>

      <section className="mt-5" aria-live="polite">
        <p className="mb-3 px-1 text-sm font-bold text-[var(--muted)]">{filtered.length} reservas</p>
        <div className="surface overflow-hidden rounded-lg">
          <div className="hidden grid-cols-[minmax(12rem,1.2fr)_7rem_7rem_7rem_minmax(11rem,1fr)_6rem_7rem_7rem] gap-3 border-b border-[var(--line)] bg-[oklch(96.5%_0.01_100)] px-5 py-3 text-[0.64rem] font-extrabold uppercase tracking-[0.08em] text-[var(--muted)] xl:grid"><span>Alumno</span><span>Curso</span><span>Turno</span><span>Horario</span><span>Menú</span><span>Formato</span><span>Pago</span><span>Reserva</span></div>
          {filtered.length === 0 ? (
            <div className="p-10 text-center"><Search className="mx-auto text-[var(--sage)]" size={34} /><h2 className="display-font mt-4 mb-2 text-2xl font-semibold">Sin coincidencias</h2><p className="mb-0 text-sm text-[var(--muted)]">Cambia la búsqueda o los filtros.</p></div>
          ) : filtered.map((reservation) => {
            const student = students.find((item) => item.id === reservation.studentId)!;
            const menu = menuItems.find((item) => item.id === reservation.menuItemId);
            const assignment = getTurnForCourse(casinoId, student.courseId, rules, config.turnTimes);
            return (
              <article key={reservation.id} className="grid grid-cols-[1fr_auto] gap-3 border-b border-[var(--line)] px-4 py-4 last:border-0 xl:grid-cols-[minmax(12rem,1.2fr)_7rem_7rem_7rem_minmax(11rem,1fr)_6rem_7rem_7rem] xl:items-center xl:px-5">
                <div className="min-w-0"><h2 className="mb-0 truncate text-sm font-extrabold">{student.name}</h2><p className="mb-0 mt-1 text-xs text-[var(--muted)] xl:hidden">{getCourseName(student.courseId)} · {assignment.turn.name} · {assignment.time}</p></div>
                <span className="row-start-1 justify-self-end rounded-full bg-[var(--forest-soft)] px-2.5 py-1 text-xs font-extrabold text-[var(--forest)] xl:col-start-7 xl:justify-self-start">{reservation.paymentStatus === "confirmado" ? "Confirmado" : "Pendiente"}</span>
                <p className="mb-0 hidden text-sm xl:block">{getCourseName(student.courseId)}</p><p className="mb-0 hidden text-sm font-bold xl:block">{assignment.turn.name}</p><p className="mb-0 hidden text-sm tabular-nums xl:block">{assignment.time}</p><p className="col-span-2 mb-0 text-xs text-[var(--muted)] xl:col-span-1 xl:text-sm">{menu?.name}</p><span className="hidden text-xs font-extrabold capitalize xl:block">{reservation.mealFormat === "estandar" ? "Estándar" : "Full"}</span>
                <span className="hidden text-xs font-extrabold text-[var(--muted)] xl:block">{reservation.source === "manual" ? "Manual" : "Online"}</span>
              </article>
            );
          })}
        </div>
      </section>

      <OptionalModules role="admin" />

      {message && <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-[60] flex -translate-x-1/2 items-center gap-3 rounded-xl bg-[var(--forest-dark)] px-5 py-4 text-sm font-bold text-[var(--paper)] shadow-[var(--shadow-lg)]" role="status"><CheckCircle2 size={19} className="text-[var(--sage)]" /> {message}</div>}
    </>
  );
}