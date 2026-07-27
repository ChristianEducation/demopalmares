"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  LoaderCircle,
  LockKeyhole,
} from "lucide-react";
import { FlowGuard } from "@/components/flow-guard";
import { PortalShell } from "@/components/portal-shell";
import { casinos, courses, students } from "@/data/demo-data";
import { formatCLP, formatLongDate } from "@/lib/format";
import { useDemo } from "@/store/demo-store";

type PaymentState = "idle" | "processing" | "approved";

export default function PaymentPage() {
  const router = useRouter();
  const {
    selectedStudentId,
    selectedDates,
    selectedMenuByDate,
    selectedMealFormat,
    configByCasino,
    menuItems,
    confirmOnlineReservation,
  } = useDemo();
  const [paymentState, setPaymentState] = useState<PaymentState>("idle");
  const [error, setError] = useState("");
  const student = students.find((item) => item.id === selectedStudentId);

  if (!student || selectedDates.length === 0) {
    return (
      <PortalShell step={3}>
        <FlowGuard title="Tu reserva aún está vacía" description="Selecciona un estudiante y al menos un plato antes de continuar al pago." />
      </PortalShell>
    );
  }

  const casino = casinos.find((item) => item.id === student.casinoId)!;
  const config = configByCasino[student.casinoId];
  const course = courses.find((item) => item.id === student.courseId)!;
  const unitPrice = selectedMealFormat === "full" ? config.price : config.standardPrice;
  const total = unitPrice * selectedDates.length;

  const pay = () => {
    if (paymentState !== "idle") return;
    setError("");
    setPaymentState("processing");
    window.setTimeout(() => {
      try {
        confirmOnlineReservation(student.id);
        setPaymentState("approved");
        window.setTimeout(() => router.push("/apoderado/confirmacion"), 350);
      } catch (caught) {
        setPaymentState("idle");
        setError(caught instanceof Error ? caught.message : "No fue posible confirmar la reserva.");
      }
    }, 900);
  };

  return (
    <PortalShell step={3}>
      <div className="mx-auto grid max-w-5xl items-start gap-8 lg:grid-cols-[1fr_23rem]">
        <section>
          <span className="eyebrow"><CreditCard size={15} /> Pago online — Simulación de demo</span>
          <h1 className="display-font mt-3 text-[clamp(2.8rem,6vw,4.7rem)] font-medium leading-none tracking-[-0.045em]">Revisa antes de confirmar</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
            No solicitaremos datos bancarios ni enviaremos información a una pasarela real.
          </p>

          <div className="surface mt-8 overflow-hidden rounded-[1.5rem]">
            <div className="flex items-start gap-4 border-b border-[var(--line)] p-5 sm:p-7">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[var(--forest-soft)] text-[var(--forest)]"><CheckCircle2 size={22} /></span>
              <div>
                <p className="mb-1 text-xs font-extrabold uppercase tracking-[0.12em] text-[var(--muted)]">Reserva</p>
                <h2 className="mb-1 text-lg font-extrabold">{student.name}</h2>
                <p className="mb-0 text-sm text-[var(--muted)]">{casino.name} · {course.name}</p>
              </div>
            </div>
            <div className="grid gap-4 border-b border-[var(--line)] p-5 sm:grid-cols-2 sm:p-7">
              <div><p className="mb-1 text-xs font-bold text-[var(--muted)]">Formato</p><strong>Menú {selectedMealFormat === "full" ? "Full" : "Estándar"}</strong></div>
              <div><p className="mb-1 text-xs font-bold text-[var(--muted)]">Valor unitario</p><strong>{formatCLP(unitPrice)}</strong></div>
            </div>
            <div className="p-5 sm:p-7">
              <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.12em] text-[var(--muted)]">Días y menú</p>
              <ul className="grid gap-3 p-0">
                {selectedDates.map((date) => {
                  const menu = menuItems.find((item) => item.id === selectedMenuByDate[date]);
                  return (
                    <li key={date} className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-3 last:border-0 last:pb-0">
                      <div><span className="font-bold">{formatLongDate(date)}</span><span className="mt-1 block text-xs text-[var(--muted)]">{menu?.name}</span></div>
                      <span className="tabular-nums text-[var(--muted)]">{formatCLP(unitPrice)}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          <Link href="/apoderado/semana" className="btn-quiet mt-4 -ml-3"><ArrowLeft size={17} /> Editar menú</Link>
          {error && <p className="mt-3 rounded-xl bg-[var(--terracotta-soft)] p-3 text-sm font-bold text-[var(--terracotta)]" role="alert">{error}</p>}
        </section>

        <aside className="rounded-[1.5rem] bg-[var(--forest-dark)] p-6 text-[var(--paper)] shadow-[var(--shadow-lg)] lg:sticky lg:top-5">
          <p className="mb-5 text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--sage)]">Total de la reserva</p>
          <div className="flex justify-between gap-4 text-sm text-[color:var(--paper)]/76"><span>{selectedDates.length} almuerzos × {formatCLP(unitPrice)}</span><span>{formatCLP(total)}</span></div>
          <div className="my-5 h-px bg-[color:var(--paper)]/15" />
          <div className="flex items-end justify-between gap-4"><span className="font-bold">Total</span><strong className="display-font text-4xl font-semibold tabular-nums">{formatCLP(total)}</strong></div>
          <button
            type="button"
            className="mt-7 flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-[var(--paper)] px-4 font-extrabold text-[var(--forest-dark)] transition-opacity disabled:cursor-wait disabled:opacity-80"
            disabled={paymentState !== "idle"}
            onClick={pay}
          >
            {paymentState === "processing" ? <><LoaderCircle size={20} className="animate-spin" /> Procesando pago...</> : paymentState === "approved" ? <><CheckCircle2 size={20} /> Pago aprobado</> : <><LockKeyhole size={18} /> Pagar {formatCLP(total)}</>}
          </button>
          <p className="mt-4 mb-0 flex items-center justify-center gap-2 text-center text-xs text-[color:var(--paper)]/64"><CreditCard size={14} /> Simulación local · Sin cobro real</p>
        </aside>
      </div>
    </PortalShell>
  );
}