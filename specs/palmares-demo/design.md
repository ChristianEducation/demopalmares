# Design consolidado — Palmares v6

## 1. Base

Partir desde la demo Alimenta.

Reutilizar:

- Next.js;
- shells;
- store/reducer;
- localStorage;
- selector de alumno;
- calendario;
- resumen;
- pago mock;
- confirmación;
- panel;
- filtros;
- búsqueda;
- responsive.

## 2. Cambio de dominio principal

Alimenta:

```text
ciclo → curso → alumno
```

Palmares:

```text
casino + curso → turno → horario
```

No arrastrar `CycleId` como fuente del turno.

## 3. Modelo

```ts
casinos[]
turns[]
courses[]
casinoCourseTurnRules[]
students[]
menuItems[]
reservations[]
reservationCutoff
selectedCasinoId
```

### Casino

```ts
type Casino = {
  id: string
  name: string
}
```

### Turn

```ts
type Turn = {
  id: string
  name: string
  time: string
}
```

### Course

```ts
type Course = {
  id: string
  name: string
}
```

### CasinoCourseTurnRule

```ts
type CasinoCourseTurnRule = {
  casinoId: string
  courseId: string
  turnId: string
}
```

### Student

```ts
type Student = {
  id: string
  name: string
  casinoId: string
  courseId: string
}
```

### Reservation

```ts
type Reservation = {
  id: string
  casinoId: string
  studentId: string
  date: string
  menuItemId: string
  source: "online" | "manual"
  amount: number
  paymentStatus: string
  reservationStatus: string
  createdAt: string
}
```

## 4. Configuración real

### Palmares Oriente

```text
3-basico → turno-1
4-basico → turno-1
5-basico → turno-1

6-basico → turno-2
7-basico → turno-2
8-basico → turno-2

1-medio → turno-3
2-medio → turno-3
3-medio → turno-3
4-medio → turno-3
```

### Palmares Central

```text
3-basico → turno-1
4-basico → turno-1

5-basico → turno-2
6-basico → turno-2
7-basico → turno-2
8-basico → turno-2

1-medio → turno-3
2-medio → turno-3
3-medio → turno-3
4-medio → turno-3
```

### Turnos

```text
turno-1 → 12:15
turno-2 → 13:00
turno-3 → 13:40
```

## 5. Helper obligatorio

Una única función:

```ts
getTurnForCourse(casinoId, courseId)
```

Debe devolver:

```ts
{
  turn,
  time
}
```

No duplicar reglas en componentes.

## 6. Multicasino reusable

Usar:

```text
selectedCasinoId
```

La pantalla `Mis casinos` cambia el contexto.

Ejemplo conceptual:

```tsx
<OperationsDashboard casinoId={selectedCasinoId} />
```

No crear:

```text
OrienteDashboard
CentralDashboard
```

si el contenido es el mismo.

### Central en la demo

Debe poder abrirse con el mismo layout.

Puede mostrar:

- resumen operativo;
- turnos;
- cursos;
- seed mock.

No necesita soportar todos los flujos de creación/pago.

El propósito es demostrar la arquitectura multicasino de forma visual sin duplicar desarrollo.

## 7. Navegación

### Administración

```text
/panel/casinos
→ elegir casino
→ /panel?casino=palmares-oriente
→ /panel?casino=palmares-central
```

La implementación exacta puede usar query, estado local o ruta dinámica, siempre que no duplique código.

### Apoderado

La demo principal puede quedar enfocada en Palmares Oriente.

## 8. Menú

Mantener un módulo centralizado.

Fuente:

`https://www.palmaresoriente.cl/presentacion-casino-colegio-menu-casino/`

Si no se puede recuperar:

`TODO_MENU_REAL`

## 9. Hora de corte

Helper central:

```ts
isReservationOpen(date, cutoff, demoMode)
```

Debe poder simular estado abierto/cerrado.

## 10. Pago

Máquina visual:

```text
idle
→ processing
→ approved
```

Sin requests externos.

## 11. Reserva manual

Debe usar el mismo modelo `Reservation`.

No crear flujo paralelo.

## 12. Persistencia

Cambiar STORAGE_KEY.

Ideal:

```text
palmares-demo-state-v1
```

No hidratar estado Alimenta.

## 13. Limpieza Alimenta

Eliminar/adaptar:

- Alimenta Casinos;
- Colegio Curimón;
- Tomás;
- créditos;
- anulaciones;
- fechas hardcodeadas heredadas;
- estadísticas irrelevantes;
- reglas buffet si Palmares usa selección distinta;
- `CycleId` donde ya no corresponda.
