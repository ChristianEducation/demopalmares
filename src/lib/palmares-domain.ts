import { casinoCourseTurnRules, courses, turns } from "@/data/demo-data";
import type {
  CasinoConfig,
  CasinoCourseTurnRule,
  CasinoId,
  DemoReservationMode,
  Turn,
  TurnId,
} from "@/types";

export const isCasinoId = (value: string): value is CasinoId =>
  value === "palmares-oriente" || value === "palmares-central";

export function getTurnForCourse(
  casinoId: CasinoId,
  courseId: string,
  rules: CasinoCourseTurnRule[] = casinoCourseTurnRules,
  turnTimes?: Record<TurnId, string>,
): { turn: Turn; time: string } {
  const rule = rules.find(
    (item) => item.casinoId === casinoId && item.courseId === courseId,
  );
  if (!rule) throw new Error(`No existe turno para ${casinoId} + ${courseId}`);
  const turn = turns.find((item) => item.id === rule.turnId);
  if (!turn) throw new Error(`No existe la definición de ${rule.turnId}`);
  const time = turnTimes?.[turn.id] ?? turn.time;
  return { turn: { ...turn, time }, time };
}

export function isReservationOpen(
  date: string,
  cutoff: string,
  mode: DemoReservationMode,
  now = new Date(),
): boolean {
  if (mode === "abierto") return true;
  if (mode === "cerrado") return false;

  const dateFormatter = new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "America/Santiago",
  });
  const timeFormatter = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "America/Santiago",
  });
  const today = dateFormatter.format(now);
  if (date > today) return true;
  if (date < today) return false;
  return timeFormatter.format(now) <= cutoff;
}

export const getCourseName = (courseId: string) =>
  courses.find((course) => course.id === courseId)?.name ?? courseId;

export const getReservationAvailabilityLabel = (
  date: string,
  config: CasinoConfig,
) =>
  isReservationOpen(date, config.reservationCutoff, config.reservationMode)
    ? "Reservas abiertas"
    : "Reservas cerradas para hoy";
