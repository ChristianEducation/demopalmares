"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from "react";
import {
  initialConfig,
  initialMenuItems,
  initialReservations,
  casinoCourseTurnRules,
  students,
} from "@/data/demo-data";
import { isReservationOpen } from "@/lib/palmares-domain";
import type {
  CasinoConfig,
  CasinoCourseTurnRule,
  CasinoId,
  MealFormat,
  MenuItem,
  PaymentStatus,
  Reservation,
  TurnId,
} from "@/types";

interface DemoState {
  selectedCasinoId: CasinoId;
  selectedStudentId: string | null;
  selectedDates: string[];
  selectedMenuByDate: Record<string, string>;
  selectedMealFormat: MealFormat;
  lastReservationIds: string[];
  reservations: Reservation[];
  menuItems: MenuItem[];
  configByCasino: Record<CasinoId, CasinoConfig>;
  rules: CasinoCourseTurnRule[];
}

interface ManualReservationInput {
  casinoId: CasinoId;
  studentId: string;
  date: string;
  menuItemId: string;
  mealFormat: MealFormat;
  paymentStatus: PaymentStatus;
}

type Action =
  | { type: "hydrate"; payload: DemoState }
  | { type: "select-casino"; casinoId: CasinoId }
  | { type: "select-student"; studentId: string; casinoId: CasinoId }
  | { type: "select-menu"; date: string; menuItemId: string }
  | { type: "remove-date"; date: string }
  | { type: "set-meal-format"; mealFormat: MealFormat }
  | { type: "create-reservations"; reservations: Reservation[] }
  | { type: "create-manual-reservation"; reservation: Reservation }
  | { type: "update-config"; casinoId: CasinoId; config: CasinoConfig }
  | { type: "update-rule"; casinoId: CasinoId; courseId: string; turnId: TurnId }
  | { type: "update-menu"; menuItemId: string; name: string; description: string }
  | { type: "reset" };

const createInitialState = (): DemoState => ({
  selectedCasinoId: "palmares-oriente",
  selectedStudentId: null,
  selectedDates: [],
  selectedMenuByDate: {},
  selectedMealFormat: "full",
  lastReservationIds: [],
  reservations: initialReservations,
  menuItems: initialMenuItems,
  configByCasino: initialConfig,
  rules: casinoCourseTurnRules,
});

function reducer(state: DemoState, action: Action): DemoState {
  switch (action.type) {
    case "hydrate":
      return action.payload;
    case "select-casino":
      if (action.casinoId === state.selectedCasinoId) return state;
      return {
        ...state,
        selectedCasinoId: action.casinoId,
        selectedStudentId: null,
        selectedDates: [],
        selectedMenuByDate: {},
        lastReservationIds: [],
      };
    case "select-student":
      return {
        ...state,
        selectedCasinoId: action.casinoId,
        selectedStudentId: action.studentId,
        selectedDates: [],
        selectedMenuByDate: {},
        lastReservationIds: [],
      };
    case "select-menu":
      return {
        ...state,
        selectedDates: state.selectedDates.includes(action.date)
          ? state.selectedDates
          : [...state.selectedDates, action.date].sort(),
        selectedMenuByDate: {
          ...state.selectedMenuByDate,
          [action.date]: action.menuItemId,
        },
      };
    case "remove-date": {
      const nextMenus = { ...state.selectedMenuByDate };
      delete nextMenus[action.date];
      return {
        ...state,
        selectedDates: state.selectedDates.filter((date) => date !== action.date),
        selectedMenuByDate: nextMenus,
      };
    }
    case "set-meal-format":
      return { ...state, selectedMealFormat: action.mealFormat };
    case "create-reservations":
      return {
        ...state,
        reservations: [...action.reservations, ...state.reservations],
        lastReservationIds: action.reservations.map((item) => item.id),
      };
    case "create-manual-reservation":
      return {
        ...state,
        reservations: [action.reservation, ...state.reservations],
      };
    case "update-config":
      return {
        ...state,
        configByCasino: { ...state.configByCasino, [action.casinoId]: action.config },
      };
    case "update-rule":
      return {
        ...state,
        rules: state.rules.map((rule) =>
          rule.casinoId === action.casinoId && rule.courseId === action.courseId
            ? { ...rule, turnId: action.turnId }
            : rule,
        ),
      };
    case "update-menu":
      return {
        ...state,
        menuItems: state.menuItems.map((item) =>
          item.id === action.menuItemId
            ? { ...item, name: action.name, description: action.description }
            : item,
        ),
      };
    case "reset":
      return createInitialState();
  }
}

interface DemoContextValue extends DemoState {
  hydrated: boolean;
  selectCasino: (casinoId: CasinoId) => void;
  selectStudent: (studentId: string) => void;
  selectMenuForDate: (date: string, menuItemId: string) => void;
  removeSelectedDate: (date: string) => void;
  setSelectedMealFormat: (mealFormat: MealFormat) => void;
  confirmOnlineReservation: (studentId: string) => Reservation[];
  addManualReservation: (input: ManualReservationInput) => Reservation;
  updateCasinoConfig: (casinoId: CasinoId, values: Partial<CasinoConfig>) => void;
  updateRule: (casinoId: CasinoId, courseId: string, turnId: TurnId) => void;
  updateMenuItem: (menuItemId: string, name: string, description: string) => void;
  resetDemo: () => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);
const STORAGE_KEY = "palmares-demo-state-v2";

const createId = (prefix: string) =>
  `${prefix}-${
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`
  }`;

const isStoredState = (value: unknown): value is DemoState => {
  if (!value || typeof value !== "object") return false;
  const state = value as Partial<DemoState>;
  return (
    Array.isArray(state.reservations) &&
    Array.isArray(state.menuItems) &&
    Array.isArray(state.rules) &&
    Array.isArray(state.selectedDates) &&
    Boolean(state.selectedMenuByDate) &&
    (state.selectedMealFormat === "full" || state.selectedMealFormat === "estandar") &&
    Boolean(state.configByCasino)
  );
};

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, createInitialState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (isStoredState(parsed)) dispatch({ type: "hydrate", payload: parsed });
        else window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [hydrated, state]);

  const confirmOnlineReservation = useCallback(
    (studentId: string) => {
      const student = students.find((item) => item.id === studentId);
      if (!student) throw new Error("No se encontró el estudiante seleccionado.");
      const config = state.configByCasino[student.casinoId];
      const reservations = state.selectedDates.flatMap((date) => {
        const menuItemId = state.selectedMenuByDate[date];
        const selectedMenu = state.menuItems.find(
          (item) =>
            item.id === menuItemId &&
            item.casinoId === student.casinoId &&
            item.date === date &&
            item.service,
        );
        const alreadyReserved = state.reservations.some(
          (item) =>
            item.casinoId === student.casinoId &&
            item.studentId === studentId &&
            item.date === date &&
            item.reservationStatus === "reservada",
        );
        if (
          !selectedMenu ||
          alreadyReserved ||
          !isReservationOpen(date, config.reservationCutoff, config.reservationMode)
        ) {
          return [];
        }
        return [
          {
            id: createId("reservation-online"),
            casinoId: student.casinoId,
            studentId,
            date,
            menuItemId: selectedMenu.id,
            mealFormat: state.selectedMealFormat,
            source: "online" as const,
            amount:
              state.selectedMealFormat === "full" ? config.price : config.standardPrice,
            paymentStatus: "confirmado" as const,
            reservationStatus: "reservada" as const,
            createdAt: new Date().toISOString(),
          },
        ];
      });
      if (reservations.length === 0) {
        throw new Error("No hay días y opciones disponibles para confirmar.");
      }
      dispatch({ type: "create-reservations", reservations });
      return reservations;
    },
    [state.configByCasino, state.menuItems, state.reservations, state.selectedDates, state.selectedMealFormat, state.selectedMenuByDate],
  );

  const addManualReservation = useCallback(
    (input: ManualReservationInput) => {
      const student = students.find(
        (item) => item.id === input.studentId && item.casinoId === input.casinoId,
      );
      if (!student) throw new Error("El estudiante no pertenece al casino seleccionado.");
      const selectedMenu = state.menuItems.find(
        (item) =>
          item.id === input.menuItemId &&
          item.casinoId === input.casinoId &&
          item.date === input.date,
      );
      if (!selectedMenu) throw new Error("El menú no corresponde a la sede y día seleccionados.");
      const duplicated = state.reservations.some(
        (item) =>
          item.casinoId === input.casinoId &&
          item.studentId === input.studentId &&
          item.date === input.date &&
          item.reservationStatus === "reservada",
      );
      if (duplicated) throw new Error("El estudiante ya tiene una reserva para ese día.");
      const config = state.configByCasino[input.casinoId];
      const reservation: Reservation = {
        id: createId("reservation-manual"),
        ...input,
        source: "manual",
        amount: input.mealFormat === "full" ? config.price : config.standardPrice,
        reservationStatus: "reservada",
        createdAt: new Date().toISOString(),
      };
      dispatch({ type: "create-manual-reservation", reservation });
      return reservation;
    },
    [state.configByCasino, state.menuItems, state.reservations],
  );

  const value = useMemo<DemoContextValue>(
    () => ({
      ...state,
      hydrated,
      selectCasino: (casinoId) => dispatch({ type: "select-casino", casinoId }),
      selectStudent: (studentId) => {
        const student = students.find((item) => item.id === studentId);
        if (!student) return;
        dispatch({ type: "select-student", studentId, casinoId: student.casinoId });
      },
      selectMenuForDate: (date, menuItemId) =>
        dispatch({ type: "select-menu", date, menuItemId }),
      removeSelectedDate: (date) => dispatch({ type: "remove-date", date }),
      setSelectedMealFormat: (mealFormat) =>
        dispatch({ type: "set-meal-format", mealFormat }),
      confirmOnlineReservation,
      addManualReservation,
      updateCasinoConfig: (casinoId, values) =>
        dispatch({
          type: "update-config",
          casinoId,
          config: { ...state.configByCasino[casinoId], ...values },
        }),
      updateRule: (casinoId, courseId, turnId) =>
        dispatch({ type: "update-rule", casinoId, courseId, turnId }),
      updateMenuItem: (menuItemId, name, description) =>
        dispatch({ type: "update-menu", menuItemId, name, description }),
      resetDemo: () => {
        window.localStorage.removeItem(STORAGE_KEY);
        dispatch({ type: "reset" });
      },
    }),
    [addManualReservation, confirmOnlineReservation, hydrated, state],
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const value = useContext(DemoContext);
  if (!value) throw new Error("useDemo debe utilizarse dentro de DemoProvider");
  return value;
}