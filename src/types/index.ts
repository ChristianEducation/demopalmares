export type CasinoId = "palmares-oriente" | "palmares-central";
export type TurnId = "turno-1" | "turno-2" | "turno-3";
export type CycleId = "primer-ciclo" | "segundo-ciclo" | "ensenanza-media";
export type MenuCategory = "plato-fondo" | "hipocalorico";
export type MealFormat = "full" | "estandar";
export type DemoReservationMode = "automatico" | "abierto" | "cerrado";
export type PaymentStatus = "pendiente" | "confirmado";
export type ReservationStatus = "reservada" | "cancelada";
export type ReservationSource = "online" | "manual";

export interface Casino {
  id: CasinoId;
  name: string;
  shortName: string;
  description: string;
}

export interface Turn {
  id: TurnId;
  name: string;
  time: string;
}

export interface Cycle {
  id: CycleId;
  name: string;
  description: string;
}

export interface Course {
  id: string;
  name: string;
  level: "basica" | "media";
  cycleId: CycleId;
}

export interface CasinoCourseTurnRule {
  casinoId: CasinoId;
  courseId: string;
  turnId: TurnId;
}

export interface Student {
  id: string;
  name: string;
  casinoId: CasinoId;
  courseId: string;
  guardianName: string;
}

export interface MenuItem {
  id: string;
  casinoId: CasinoId;
  date: string;
  dayName: string;
  name: string;
  description: string;
  category: MenuCategory;
  service: boolean;
}

export interface Reservation {
  id: string;
  casinoId: CasinoId;
  studentId: string;
  date: string;
  menuItemId: string;
  mealFormat: MealFormat;
  source: ReservationSource;
  amount: number;
  paymentStatus: PaymentStatus;
  reservationStatus: ReservationStatus;
  createdAt: string;
}

export interface CasinoConfig {
  reservationCutoff: string;
  reservationMode: DemoReservationMode;
  price: number;
  standardPrice: number;
  turnTimes: Record<TurnId, string>;
}