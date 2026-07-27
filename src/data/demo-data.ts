import type {
  Casino,
  CasinoConfig,
  CasinoCourseTurnRule,
  CasinoId,
  Course,
  Cycle,
  MealFormat,
  MenuItem,
  Reservation,
  Student,
  Turn,
} from "@/types";

export const DEMO_OPERATION_DATE = "2026-07-27";

export const menuSourceDocuments: Record<CasinoId, { label: string; sourceName: string }> = {
  "palmares-oriente": {
    label: "Menú semana del 27 al 30 de julio",
    sourceName: "Menu-oriente-27-julio.pdf",
  },
  "palmares-central": {
    label: "Menú semana del 27 al 30 de julio",
    sourceName: "Menu-central-27-julio.pdf · Palmares Santa Luisa",
  },
};

export const menuServiceNotes = [
  "Ensalada y postre conforme a disponibilidad.",
  "Menú sujeto a modificación.",
  "Transferencias posteriores a las 08:00 no son consideradas.",
  "Si una colación no será retirada, avisar antes de las 10:00 para devolver o postergar el ticket.",
];

export const casinos: Casino[] = [
  {
    id: "palmares-oriente",
    name: "Palmares Oriente",
    shortName: "Oriente",
    description: "Operación principal de la demostración.",
  },
  {
    id: "palmares-central",
    name: "Palmares Central",
    shortName: "Central",
    description: "Misma plataforma, configuración propia.",
  },
];

export const cycles: Cycle[] = [
  { id: "primer-ciclo", name: "Primer ciclo", description: "3° y 4° básico" },
  { id: "segundo-ciclo", name: "Segundo ciclo", description: "5° a 8° básico" },
  { id: "ensenanza-media", name: "Enseñanza media", description: "I a IV medio" },
];

export const courses: Course[] = [
  { id: "3-basico", name: "3° básico", level: "basica", cycleId: "primer-ciclo" },
  { id: "4-basico", name: "4° básico", level: "basica", cycleId: "primer-ciclo" },
  { id: "5-basico", name: "5° básico", level: "basica", cycleId: "segundo-ciclo" },
  { id: "6-basico", name: "6° básico", level: "basica", cycleId: "segundo-ciclo" },
  { id: "7-basico", name: "7° básico", level: "basica", cycleId: "segundo-ciclo" },
  { id: "8-basico", name: "8° básico", level: "basica", cycleId: "segundo-ciclo" },
  { id: "1-medio", name: "I medio", level: "media", cycleId: "ensenanza-media" },
  { id: "2-medio", name: "II medio", level: "media", cycleId: "ensenanza-media" },
  { id: "3-medio", name: "III medio", level: "media", cycleId: "ensenanza-media" },
  { id: "4-medio", name: "IV medio", level: "media", cycleId: "ensenanza-media" },
];

export const turns: Turn[] = [
  { id: "turno-1", name: "Turno 1", time: "12:15" },
  { id: "turno-2", name: "Turno 2", time: "13:00" },
  { id: "turno-3", name: "Turno 3", time: "13:40" },
];

const turnByCourse: Record<CasinoId, Record<string, Turn["id"]>> = {
  "palmares-oriente": {
    "3-basico": "turno-1", "4-basico": "turno-1", "5-basico": "turno-1",
    "6-basico": "turno-2", "7-basico": "turno-2", "8-basico": "turno-2",
    "1-medio": "turno-3", "2-medio": "turno-3", "3-medio": "turno-3", "4-medio": "turno-3",
  },
  "palmares-central": {
    "3-basico": "turno-1", "4-basico": "turno-1",
    "5-basico": "turno-2", "6-basico": "turno-2", "7-basico": "turno-2", "8-basico": "turno-2",
    "1-medio": "turno-3", "2-medio": "turno-3", "3-medio": "turno-3", "4-medio": "turno-3",
  },
};

export const casinoCourseTurnRules: CasinoCourseTurnRule[] = casinos.flatMap((casino) =>
  courses.map((course) => ({
    casinoId: casino.id,
    courseId: course.id,
    turnId: turnByCourse[casino.id][course.id],
  })),
);

const firstNames = [
  "Amanda", "Benjamín", "Catalina", "Diego", "Elena", "Facundo",
  "Gabriela", "Hernán", "Isidora", "Joaquín", "Laura", "Martín",
  "Natalia", "Octavio", "Paz", "Raimundo", "Sofía", "Trinidad",
  "Vicente", "Josefa",
];

const surnames = [
  "Araya Soto", "Bustos Mella", "Cáceres Rojas", "Delgado Silva",
  "Espinoza Vera", "Fuentes Lagos", "Godoy Pérez", "Herrera Díaz",
  "Ibarra Morales", "Jara Contreras",
];

export const students: Student[] = casinos.flatMap((casino, casinoIndex) =>
  courses.flatMap((course, courseIndex) =>
    Array.from({ length: 2 }, (_, studentIndex) => {
      const nameIndex = courseIndex * 2 + studentIndex;
      return {
        id: `${casino.id}-student-${nameIndex + 1}`,
        name: `${firstNames[(nameIndex + casinoIndex * 3) % firstNames.length]} ${surnames[(nameIndex + casinoIndex * 2) % surnames.length]}`,
        casinoId: casino.id,
        courseId: course.id,
        guardianName: `${firstNames[(nameIndex + 7) % firstNames.length]} ${surnames[(nameIndex + 4) % surnames.length]}`,
      };
    }),
  ),
);

export const guidedStudentId = "palmares-oriente-student-5";

const menu = (
  casinoId: CasinoId,
  date: string,
  dayName: string,
  category: MenuItem["category"],
  name: string,
): MenuItem => ({
  id: `${casinoId}-${date}-${category}`,
  casinoId,
  date,
  dayName,
  category,
  name,
  description:
    category === "plato-fondo"
      ? "Plato de fondo · Ensalada · Postre"
      : "Opción hipocalórica · Ensalada · Postre",
  service: true,
});

export const initialMenuItems: MenuItem[] = [
  menu("palmares-central", "2026-07-27", "Lunes", "plato-fondo", "Fideos con salsa boloñesa"),
  menu("palmares-central", "2026-07-27", "Lunes", "hipocalorico", "Tortilla de verduras con ensaladas"),
  menu("palmares-central", "2026-07-28", "Martes", "plato-fondo", "Pollo apanado con puré"),
  menu("palmares-central", "2026-07-28", "Martes", "hipocalorico", "Pollo con ensaladas"),
  menu("palmares-central", "2026-07-29", "Miércoles", "plato-fondo", "Carne al jugo con arroz"),
  menu("palmares-central", "2026-07-29", "Miércoles", "hipocalorico", "Carne con ensaladas"),
  menu("palmares-central", "2026-07-30", "Jueves", "plato-fondo", "Nugget con papas fritas o porotos (reservar porotos)"),
  menu("palmares-central", "2026-07-30", "Jueves", "hipocalorico", "Atún con ensaladas"),
  menu("palmares-oriente", "2026-07-27", "Lunes", "plato-fondo", "Carne al jugo con arroz"),
  menu("palmares-oriente", "2026-07-27", "Lunes", "hipocalorico", "Tortilla de verduras con ensaladas"),
  menu("palmares-oriente", "2026-07-28", "Martes", "plato-fondo", "Croqueta de pollo con puré o porotos (reserva)"),
  menu("palmares-oriente", "2026-07-28", "Martes", "hipocalorico", "Omellete jamon queso con ensaladas"),
  menu("palmares-oriente", "2026-07-29", "Miércoles", "plato-fondo", "Hamburguesa con papas fritas"),
  menu("palmares-oriente", "2026-07-29", "Miércoles", "hipocalorico", "Atún con ensaladas"),
  menu("palmares-oriente", "2026-07-30", "Jueves", "plato-fondo", "Fideos con salsa Alfredo"),
  menu("palmares-oriente", "2026-07-30", "Jueves", "hipocalorico", "Croqueta de jurel con ensaladas"),
];

export const initialConfig: Record<CasinoId, CasinoConfig> = {
  "palmares-oriente": {
    reservationCutoff: "08:00",
    reservationMode: "abierto",
    price: 4500,
    standardPrice: 4000,
    turnTimes: { "turno-1": "12:15", "turno-2": "13:00", "turno-3": "13:40" },
  },
  "palmares-central": {
    reservationCutoff: "08:00",
    reservationMode: "abierto",
    price: 4500,
    standardPrice: 4000,
    turnTimes: { "turno-1": "12:15", "turno-2": "13:00", "turno-3": "13:40" },
  },
};

const createSeedReservations = (
  casinoId: CasinoId,
  count: number,
  offset: number,
): Reservation[] => {
  const casinoStudents = students.filter(
    (student) => student.casinoId === casinoId && student.id !== guidedStudentId,
  );
  const mondayMenus = initialMenuItems.filter(
    (item) => item.casinoId === casinoId && item.date === DEMO_OPERATION_DATE,
  );
  return Array.from({ length: count }, (_, index) => {
    const student = casinoStudents[(index + offset) % casinoStudents.length];
    const selectedMenu = mondayMenus[index % mondayMenus.length];
    const mealFormat: MealFormat = index % 3 === 0 ? "estandar" : "full";
    return {
      id: `${casinoId}-seed-${index + 1}`,
      casinoId,
      studentId: student.id,
      date: DEMO_OPERATION_DATE,
      menuItemId: selectedMenu.id,
      mealFormat,
      source: index % 7 === 0 ? "manual" : "online",
      amount: mealFormat === "full" ? initialConfig[casinoId].price : initialConfig[casinoId].standardPrice,
      paymentStatus: index % 8 === 0 ? "pendiente" : "confirmado",
      reservationStatus: "reservada",
      createdAt: new Date(Date.UTC(2026, 6, 27, 11, index * 3)).toISOString(),
    };
  });
};

export const initialReservations: Reservation[] = [
  ...createSeedReservations("palmares-oriente", 18, 0),
  ...createSeedReservations("palmares-central", 12, 3),
];