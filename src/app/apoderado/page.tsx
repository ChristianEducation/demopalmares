"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Building2,
  Check,
  GraduationCap,
  UserRound,
  WalletCards,
} from "lucide-react";
import { PortalShell } from "@/components/portal-shell";
import {
  casinos,
  courses,
  cycles,
  guidedStudentId,
  students,
} from "@/data/demo-data";
import { formatCLP } from "@/lib/format";
import { useDemo } from "@/store/demo-store";
import type { CasinoId, CycleId } from "@/types";

export default function StudentSelectionPage() {
  const router = useRouter();
  const {
    configByCasino,
    selectedCasinoId,
    selectCasino,
    selectStudent,
  } = useDemo();
  const [casinoId, setCasinoId] = useState<CasinoId>(selectedCasinoId);
  const [cycleId, setCycleId] = useState<CycleId | "">("");
  const [courseId, setCourseId] = useState("");
  const [studentId, setStudentId] = useState("");

  const filteredCourses = useMemo(
    () => courses.filter((course) => course.cycleId === cycleId),
    [cycleId],
  );
  const filteredStudents = useMemo(
    () =>
      students.filter(
        (student) => student.casinoId === casinoId && student.courseId === courseId,
      ),
    [casinoId, courseId],
  );
  const student = students.find((item) => item.id === studentId);
  const course = courses.find((item) => item.id === courseId);
  const casino = casinos.find((item) => item.id === casinoId)!;
  const config = configByCasino[casinoId];

  const chooseCasino = (nextCasinoId: CasinoId) => {
    setCasinoId(nextCasinoId);
    setCycleId("");
    setCourseId("");
    setStudentId("");
    selectCasino(nextCasinoId);
  };

  const chooseGuidedStudent = () => {
    const guidedStudent = students.find((item) => item.id === guidedStudentId)!;
    const guidedCourse = courses.find((item) => item.id === guidedStudent.courseId)!;
    setCasinoId(guidedStudent.casinoId);
    setCycleId(guidedCourse.cycleId);
    setCourseId(guidedStudent.courseId);
    setStudentId(guidedStudent.id);
    selectCasino(guidedStudent.casinoId);
  };

  const continueFlow = () => {
    if (!studentId) return;
    selectStudent(studentId);
    router.push("/apoderado/semana");
  };

  return (
    <PortalShell step={1}>
      <div className="grid items-start gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
        <section className="lg:sticky lg:top-8">
          <span className="eyebrow"><UserRound size={15} /> Nueva reserva</span>
          <h1 className="display-font mt-4 max-w-xl text-[clamp(2.8rem,6vw,4.9rem)] font-medium leading-[0.95] tracking-[-0.045em]">
            Primero la sede. Después, solo lo necesario.
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-[var(--muted)]">
            Elige sede, ciclo, curso y estudiante. Cada paso reduce las opciones del siguiente.
          </p>
          <button type="button" className="btn-quiet mt-4 -ml-3" onClick={chooseGuidedStudent}>
            Probar caso de 5° básico Oriente <ArrowRight size={17} />
          </button>
        </section>

        <section className="surface rounded-[1.75rem] p-5 sm:p-8 lg:p-10" aria-label="Selección del estudiante">
          <fieldset>
            <legend className="mb-3 flex w-full items-center justify-between text-sm font-extrabold">
              <span><span className="mr-2 text-[var(--terracotta)]">01</span>Sede del colegio</span>
              {casinoId && <Check size={17} className="text-[var(--forest)]" aria-label="Completado" />}
            </legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {casinos.map((item) => {
                const selected = item.id === casinoId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`min-h-24 rounded-2xl border p-4 text-left transition-colors ${selected ? "border-[var(--forest)] bg-[var(--forest-soft)]" : "border-[var(--line)] bg-[var(--paper)] hover:border-[var(--sage)]"}`}
                    onClick={() => chooseCasino(item.id)}
                    aria-pressed={selected}
                  >
                    <span className="flex items-center gap-2 font-extrabold"><Building2 size={18} /> {item.name}</span>
                    <span className="mt-1 block text-xs text-[var(--muted)]">Menú y operación propios</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-6 grid gap-6">
            <label className="grid gap-2" htmlFor="cycle">
              <span className="flex items-center justify-between text-sm font-extrabold">
                <span><span className="mr-2 text-[var(--terracotta)]">02</span>Ciclo</span>
                {cycleId && <Check size={17} className="text-[var(--forest)]" aria-label="Completado" />}
              </span>
              <select
                id="cycle"
                className="field"
                value={cycleId}
                onChange={(event) => {
                  setCycleId(event.target.value as CycleId | "");
                  setCourseId("");
                  setStudentId("");
                }}
              >
                <option value="">Selecciona un ciclo</option>
                {cycles.map((item) => <option key={item.id} value={item.id}>{item.name} · {item.description}</option>)}
              </select>
            </label>

            <label className="grid gap-2" htmlFor="course">
              <span className="flex items-center justify-between text-sm font-extrabold">
                <span><span className="mr-2 text-[var(--terracotta)]">03</span>Curso</span>
                {courseId && <Check size={17} className="text-[var(--forest)]" aria-label="Completado" />}
              </span>
              <select
                id="course"
                className="field"
                value={courseId}
                disabled={!cycleId}
                onChange={(event) => {
                  setCourseId(event.target.value);
                  setStudentId("");
                }}
              >
                <option value="">{cycleId ? "Selecciona un curso" : "Primero selecciona el ciclo"}</option>
                {filteredCourses.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
            </label>

            <label className="grid gap-2" htmlFor="student">
              <span className="flex items-center justify-between text-sm font-extrabold">
                <span><span className="mr-2 text-[var(--terracotta)]">04</span>Estudiante</span>
                {studentId && <Check size={17} className="text-[var(--forest)]" aria-label="Completado" />}
              </span>
              <select
                id="student"
                className="field"
                value={studentId}
                disabled={!courseId}
                onChange={(event) => setStudentId(event.target.value)}
              >
                <option value="">{courseId ? "Selecciona un estudiante" : "Primero selecciona el curso"}</option>
                {filteredStudents.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
            </label>
          </div>

          {student && (
            <div className="mt-8 rounded-2xl bg-[var(--forest-soft)] p-5" aria-live="polite">
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[var(--forest)] text-[var(--paper)]">
                  <GraduationCap size={22} />
                </span>
                <div className="min-w-0">
                  <p className="mb-1 font-extrabold text-[var(--forest-dark)]">{student.name}</p>
                  <p className="mb-0 text-sm text-[var(--forest)]">{course?.name} · {casino.name}</p>
                </div>
              </div>
              <div className="mt-5 grid gap-3 border-t border-[color:var(--forest)]/12 pt-4 sm:grid-cols-2">
                <div>
                  <p className="mb-1 text-xs font-bold text-[var(--forest)]">Menú Full</p>
                  <strong className="inline-flex items-center gap-2 tabular-nums"><WalletCards size={16} /> {formatCLP(config.price)}</strong>
                </div>
                <div>
                  <p className="mb-1 text-xs font-bold text-[var(--forest)]">Menú Estándar</p>
                  <strong className="inline-flex items-center gap-2 tabular-nums"><WalletCards size={16} /> {formatCLP(config.standardPrice)}</strong>
                </div>
              </div>
            </div>
          )}

          <button type="button" className="btn-primary mt-8 w-full" disabled={!student} onClick={continueFlow}>
            Elegir días y menú <ArrowRight size={18} />
          </button>
        </section>
      </div>
    </PortalShell>
  );
}