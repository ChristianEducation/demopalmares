"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock3,
  RotateCcw,
  Save,
  SlidersHorizontal,
  UtensilsCrossed,
  WalletCards,
} from "lucide-react";
import { PanelHeader } from "@/components/panel-ui";
import { casinos, courses, menuSourceDocuments, turns } from "@/data/demo-data";
import { useDemo } from "@/store/demo-store";
import type { CasinoConfig, CasinoId, DemoReservationMode, TurnId } from "@/types";

export function CasinoSettings({ casinoId }: { casinoId: CasinoId }) {
  const {
    configByCasino,
    menuItems,
    rules,
    selectCasino,
    updateCasinoConfig,
    updateRule,
    updateMenuItem,
    resetDemo,
  } = useDemo();
  const [draft, setDraft] = useState<CasinoConfig>(configByCasino[casinoId]);
  const [message, setMessage] = useState("");
  const casino = casinos.find((item) => item.id === casinoId)!;
  const source = menuSourceDocuments[casinoId];
  const siteMenuItems = menuItems.filter((item) => item.casinoId === casinoId);

  useEffect(() => selectCasino(casinoId), [casinoId, selectCasino]);
  useEffect(() => setDraft(configByCasino[casinoId]), [casinoId, configByCasino]);
  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => setMessage(""), 3200);
    return () => window.clearTimeout(timer);
  }, [message]);

  const save = () => {
    updateCasinoConfig(casinoId, draft);
    setMessage(`Configuración de ${casino.name} guardada.`);
  };

  const reset = () => {
    resetDemo();
    setMessage("Datos iniciales de la demo restaurados.");
  };

  return (
    <>
      <PanelHeader
        eyebrow={`Configuración · ${casino.name}`}
        title="Reglas de operación"
        description="Cada sede conserva su menú, precios, horarios y asignaciones dentro de la misma plataforma."
      />

      <div className="grid items-start gap-7 xl:grid-cols-2">
        <SettingsCard icon={Clock3} title="Cierre de reservas" description="Después de la hora límite, el portal bloquea la reserva online para el día.">
          <label className="grid gap-2"><span className="text-sm font-extrabold">Hora límite</span><input className="field" type="time" value={draft.reservationCutoff} onChange={(event) => setDraft({ ...draft, reservationCutoff: event.target.value })} /></label>
          <fieldset className="mt-5"><legend className="mb-3 text-sm font-extrabold">Simular disponibilidad</legend><div className="grid grid-cols-3 gap-2 rounded-xl bg-[oklch(94%_0.014_110)] p-1">{(["automatico", "abierto", "cerrado"] as DemoReservationMode[]).map((mode) => <button key={mode} type="button" className={`min-h-12 rounded-lg px-2 text-xs font-extrabold capitalize transition-colors ${draft.reservationMode === mode ? "bg-[var(--paper)] text-[var(--forest-dark)] shadow-sm" : "text-[var(--muted)]"}`} onClick={() => setDraft({ ...draft, reservationMode: mode })}>{mode}</button>)}</div></fieldset>
        </SettingsCard>

        <SettingsCard icon={WalletCards} title="Valores del menú" description="Valores Full y Estándar informados en los documentos entregados para ambas sedes.">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2"><span className="text-sm font-extrabold">Full</span><div className="relative"><span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-[var(--muted)]">$</span><input className="field !pl-8 tabular-nums" type="number" min="0" step="100" value={draft.price} onChange={(event) => setDraft({ ...draft, price: Number(event.target.value) })} /></div></label>
            <label className="grid gap-2"><span className="text-sm font-extrabold">Estándar</span><div className="relative"><span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-[var(--muted)]">$</span><input className="field !pl-8 tabular-nums" type="number" min="0" step="100" value={draft.standardPrice} onChange={(event) => setDraft({ ...draft, standardPrice: Number(event.target.value) })} /></div></label>
          </div>
        </SettingsCard>

        <SettingsCard icon={SlidersHorizontal} title="Turnos y horarios" description="Los horarios se aplican a todos los cursos vinculados a cada turno.">
          <div className="grid gap-4 sm:grid-cols-3">{turns.map((turn) => <label key={turn.id} className="grid gap-2"><span className="text-sm font-extrabold">{turn.name}</span><input className="field" type="time" value={draft.turnTimes[turn.id]} onChange={(event) => setDraft({ ...draft, turnTimes: { ...draft.turnTimes, [turn.id]: event.target.value } })} /></label>)}</div>
        </SettingsCard>

        <SettingsCard icon={UtensilsCrossed} title="Curso → turno" description="Esta tabla es la fuente operativa; el ciclo solo organiza el selector del apoderado.">
          <div className="grid gap-2">{courses.map((course) => { const rule = rules.find((item) => item.casinoId === casinoId && item.courseId === course.id)!; return <label key={course.id} className={`grid grid-cols-[1fr_9rem] items-center gap-4 rounded-xl px-3 py-2 ${course.id === "5-basico" ? "bg-[var(--terracotta-soft)]" : "bg-[oklch(97%_0.008_100)]"}`}><span className="text-sm font-bold">{course.name}{course.id === "5-basico" && <small className="ml-2 text-[var(--terracotta)]">caso diferencial</small>}</span><select className="field min-h-11 !py-2" value={rule.turnId} onChange={(event) => updateRule(casinoId, course.id, event.target.value as TurnId)}>{turns.map((turn) => <option key={turn.id} value={turn.id}>{turn.name}</option>)}</select></label>; })}</div>
        </SettingsCard>
      </div>

      <section className="surface mt-7 rounded-[1.5rem] p-5 sm:p-7">
        <div className="mb-6 border-b border-[var(--line)] pb-5">
          <p className="eyebrow mb-2">Contenido por sede</p>
          <h2 className="display-font mb-1 text-3xl font-semibold">Menú de {casino.shortName}</h2>
          <p className="mb-0 max-w-2xl text-sm text-[var(--muted)]">Transcripción verificada de <strong>{source.sourceName}</strong>. Los cambios realizados aquí solo afectan esta demo local.</p>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">{siteMenuItems.map((item) => <article key={item.id} className="rounded-xl border border-[var(--line)] p-4"><p className="mb-3 text-xs font-extrabold uppercase tracking-[0.1em] text-[var(--terracotta)]">{item.dayName} · {item.category === "plato-fondo" ? "Plato de fondo" : "Hipocalórico"}</p><label className="grid gap-2"><span className="text-xs font-bold text-[var(--muted)]">Preparación</span><input className="field" value={item.name} onChange={(event) => updateMenuItem(item.id, event.target.value, item.description)} /></label><label className="mt-3 grid gap-2"><span className="text-xs font-bold text-[var(--muted)]">Incluye</span><textarea className="field min-h-20 resize-y" value={item.description} onChange={(event) => updateMenuItem(item.id, item.name, event.target.value)} /></label></article>)}</div>
      </section>

      <div className="sticky bottom-4 z-10 mt-7 flex flex-col gap-3 rounded-[1.3rem] border border-[var(--line)] bg-[var(--paper)] p-4 shadow-[var(--shadow-lg)] sm:flex-row sm:items-center sm:justify-between"><button type="button" className="btn-danger" onClick={reset}><RotateCcw size={17} /> Restaurar datos iniciales</button><button type="button" className="btn-primary" onClick={save}><Save size={18} /> Guardar cambios</button></div>
      {message && <div className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-xl bg-[var(--forest-dark)] px-5 py-4 text-sm font-bold text-[var(--paper)] shadow-xl" role="status"><CheckCircle2 size={19} className="text-[var(--sage)]" /> {message}</div>}
    </>
  );
}

function SettingsCard({ icon: Icon, title, description, children }: { icon: typeof Clock3; title: string; description: string; children: React.ReactNode }) {
  return <section className="surface rounded-[1.5rem] p-6 sm:p-7"><span className="grid size-11 place-items-center rounded-xl bg-[var(--forest-soft)] text-[var(--forest)]"><Icon size={20} /></span><h2 className="display-font mt-5 mb-2 text-3xl font-semibold">{title}</h2><p className="mb-6 text-sm leading-relaxed text-[var(--muted)]">{description}</p>{children}</section>;
}