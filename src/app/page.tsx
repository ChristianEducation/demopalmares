"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Building2,
  ChefHat,
  Check,
  Clock3,
  Layers3,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import { Brand, DemoBadge, DemoNotice } from "@/components/brand";

type AccessProfile = "apoderado" | "cocina" | "administracion";

const profiles = [
  {
    id: "apoderado" as const,
    label: "Apoderado",
    description: "Elige sede, estudiante y menú para reservar en Oriente o Central.",
    eyebrow: "Reservar almuerzo",
    icon: UsersRound,
    href: "/apoderado",
  },
  {
    id: "cocina" as const,
    label: "Cocina",
    description: "Revisa la producción del día organizada por turno, curso y opción.",
    eyebrow: "Preparar servicio",
    icon: ChefHat,
    href: "/panel/palmares-oriente/cocina",
  },
  {
    id: "administracion" as const,
    label: "Administración",
    description: "Gestiona ambos casinos desde una misma plataforma.",
    eyebrow: "Ver operación",
    icon: Building2,
    href: "/panel/casinos",
  },
];

export default function HomePage() {
  const router = useRouter();
  const [selected, setSelected] = useState<AccessProfile>("apoderado");
  const activeProfile = profiles.find((profile) => profile.id === selected)!;

  return (
    <main id="contenido-principal" className="min-h-dvh bg-[var(--paper)]">
      <div className="grid min-h-dvh lg:grid-cols-[minmax(0,0.93fr)_minmax(36rem,1.07fr)]">
        <section className="relative flex min-h-[34rem] flex-col overflow-hidden border-b border-[var(--line)] bg-[var(--cream)] px-5 py-5 sm:px-8 lg:min-h-dvh lg:border-b-0 lg:border-r lg:px-[clamp(2.5rem,6vw,6.5rem)] lg:py-7">
          <header className="flex items-center justify-between gap-4">
            <Brand />
            <DemoBadge />
          </header>

          <div className="my-auto max-w-[42rem] py-14 lg:py-20">
            <span className="eyebrow">
              <Layers3 size={15} /> Una plataforma · Dos casinos
            </span>
            <h1 className="display-font mt-5 text-[clamp(3.6rem,8vw,7.2rem)] font-medium leading-[0.86] tracking-[-0.065em]">
              Cada sede,
              <br />
              en una sola vista.
            </h1>
            <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-[var(--muted)] sm:text-xl">
              Reservas por sede, menús reales de la semana e información consolidada
              para Administración y Cocina.
            </p>
            <div className="mt-9 grid max-w-[34rem] gap-3 border-t border-[var(--line)] pt-6 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 text-[var(--forest)]" size={18} />
                <div>
                  <p className="mb-0 text-sm font-extrabold">Palmares Oriente</p>
                  <p className="mb-0 text-xs text-[var(--muted)]">Menú y reglas propios</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock3 className="mt-0.5 text-[var(--terracotta)]" size={18} />
                <div>
                  <p className="mb-0 text-sm font-extrabold">Palmares Central</p>
                  <p className="mb-0 text-xs text-[var(--muted)]">Menú y reglas propios</p>
                </div>
              </div>
            </div>
          </div>

          <DemoNotice />
        </section>

        <section className="flex items-center px-5 py-12 sm:px-8 lg:px-[clamp(3rem,7vw,7rem)] lg:py-16">
          <div className="mx-auto w-full max-w-[43rem]">
            <p className="eyebrow mb-3">Acceso a la demostración</p>
            <h2 className="display-font mb-3 text-[clamp(2.7rem,5vw,4.3rem)] font-medium leading-none tracking-[-0.045em]">
              Elige una perspectiva
            </h2>
            <p className="mb-8 max-w-xl text-[var(--muted)]">
              Los tres roles trabajan sobre el mismo estado mock de la plataforma.
            </p>

            <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {profiles.map((profile) => {
                const active = selected === profile.id;
                const Icon = profile.icon;
                return (
                  <button
                    key={profile.id}
                    type="button"
                    className={`group grid w-full grid-cols-[2.75rem_1fr_2rem] items-center gap-4 px-1 py-5 text-left transition-colors sm:py-6 ${active ? "text-[var(--forest-dark)]" : "text-[var(--muted)] hover:text-[var(--ink)]"}`}
                    onClick={() => setSelected(profile.id)}
                    aria-pressed={active}
                  >
                    <span className={`grid size-11 place-items-center rounded-xl transition-colors ${active ? "bg-[var(--forest)] text-[var(--paper)]" : "bg-[var(--cream)] text-[var(--muted)] group-hover:bg-[var(--forest-soft)]"}`}>
                      <Icon size={20} />
                    </span>
                    <span>
                      <small className="mb-1 block text-[0.67rem] font-extrabold uppercase tracking-[0.12em] text-[var(--terracotta)]">{profile.eyebrow}</small>
                      <strong className="block text-base font-extrabold sm:text-lg">{profile.label}</strong>
                      <span className="mt-1 block text-sm leading-relaxed text-[var(--muted)]">{profile.description}</span>
                    </span>
                    <span className={`grid size-7 place-items-center rounded-full border ${active ? "border-[var(--forest)] bg-[var(--forest)] text-[var(--paper)]" : "border-[var(--line)]"}`} aria-hidden="true">
                      {active && <Check size={15} />}
                    </span>
                  </button>
                );
              })}
            </div>

            <button type="button" className="btn-primary mt-7 w-full justify-between sm:w-auto sm:min-w-72" onClick={() => router.push(activeProfile.href)}>
              Continuar como {activeProfile.label}
              <ArrowRight size={18} />
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}