# Requirements consolidados — Palmares Demo v6

# A. Global

## R1 — Identidad

La demo debe representar:

**Plataforma Palmares**

Casinos:

- Palmares Oriente
- Palmares Central

No mostrar branding Alimenta ni Colegio Curimón.

## R2 — Aviso de demo

Mostrar discretamente:

> Demo referencial. Los flujos y detalles definitivos se ajustan según la operación de cada casino.

## R3 — Roles

1. Apoderado
2. Cocina
3. Administración

---

# B. Multicasino

## R4 — Pantalla `Mis casinos`

Debe mostrar dos tarjetas/filas:

### Palmares Oriente
CTA: `Ver operación`

### Palmares Central
CTA: `Ver operación`

NO usar:

- En construcción
- En configuración
- Próximamente
- Deshabilitado

## R5 — Reutilización

Los dos casinos deben utilizar la **misma vista reusable**.

No crear:

- `/panel-oriente`
- `/panel-central`
- componentes duplicados;
- stores separados innecesariamente.

La selección del casino cambia el **contexto/configuración**, no la aplicación.

## R6 — Alcance de Central en demo

Palmares Central puede mostrar una versión resumida/referencial del mismo panel.

Debe poder verse:

- nombre del casino;
- turnos;
- cursos asociados;
- algunos datos seed mock;
- estructura de operación equivalente.

No es necesario construir un segundo recorrido E2E completo.

La intención es mostrar cómo funcionaría en la plataforma real.

---

# C. Regla Curso → Turno

## R7 — Palmares Oriente

| Cursos | Turno | Hora |
|---|---|---|
| 3°–5° básico | Turno 1 | 12:15 |
| 6°–8° básico | Turno 2 | 13:00 |
| I–IV medio | Turno 3 | 13:40 |

## R8 — Palmares Central

| Cursos | Turno | Hora |
|---|---|---|
| 3°–4° básico | Turno 1 | 12:15 |
| 5°–8° básico | Turno 2 | 13:00 |
| I–IV medio | Turno 3 | 13:40 |

## R9 — Fuente de verdad

La asignación debe depender de:

`casinoId + courseId`

No usar `CycleId` como fuente de turno.

## R10 — Caso diferencial obligatorio

Validar:

- Oriente + 5° básico → Turno 1 / 12:15
- Central + 5° básico → Turno 2 / 13:00

---

# D. Apoderado — Palmares Oriente

## R11 — Curso y alumno

Flujo:

`Curso → Alumno`

Al seleccionar el alumno, el sistema puede mostrar discretamente:

- turno;
- horario.

## R12 — Días

Permitir seleccionar uno o más días.

## R13 — Menú

Fuente prioritaria:

`https://www.palmaresoriente.cl/presentacion-casino-colegio-menu-casino/`

No inventar contenido presentado como real.

## R14 — Hora de corte

Debe existir una hora configurable.

Después del corte:

- impedir reserva online;
- mostrar `Reservas cerradas para hoy`.

La demo debe permitir forzar visualmente el estado cerrado.

## R15 — Resumen

Mostrar:

- casino;
- alumno;
- curso;
- turno;
- horario;
- fecha(s);
- menú;
- total.

## R16 — Pago

CTA:

`Continuar al pago`

Pantalla:

**Pago online — Simulación de demo**

No usar integración real.

Flujo:

`pendiente → procesando → aprobado`

## R17 — Confirmación

Crear una reserva mock y persistir:

- casino;
- alumno;
- curso;
- fecha;
- menú;
- estado de pago;
- estado de reserva.

Turno/horario deben derivarse.

---

# E. Cocina

## R18 — Producción de hoy

Mostrar:

- total general;
- total por turno;
- total por menú.

## R19 — Palmares Oriente

### Turno 1 — 12:15
3°–5° básico

### Turno 2 — 13:00
6°–8° básico

### Turno 3 — 13:40
I–IV medio

## R20 — Detalle

- alumno;
- curso;
- menú;
- turno.

No mostrar datos financieros innecesarios.

---

# F. Administración

## R21 — Operación del casino seleccionado

La misma pantalla debe funcionar según `selectedCasinoId`.

Mostrar:

- nombre del casino;
- reservas del día;
- pagos confirmados;
- totales por turno;
- estado de reservas abiertas/cerradas.

## R22 — Listado

- alumno;
- curso;
- turno;
- horario;
- fecha;
- menú;
- pago;
- reserva.

## R23 — Filtros

- alumno;
- curso;
- turno;
- menú.

## R24 — Reserva manual

Botón:

`+ Agregar reserva manual`

Campos:

- curso;
- alumno;
- día;
- menú;
- estado de pago.

Debe derivar turno/horario según el casino seleccionado.

## R25 — Configuración

Mostrar/editable mock:

- hora límite;
- cursos;
- reglas curso → turno;
- turnos/horarios;
- menú;
- precios mock.

---

# G. Estado y persistencia

## R26 — Store

Reutilizar store mock/localStorage de Alimenta cuando convenga.

Cambiar obligatoriamente:

`alimenta-demo-state-v2`

por una clave propia de Palmares.

## R27 — Reserva online

Una reserva debe:

- aparecer en Administración;
- actualizar Cocina;
- mantener casino/curso/alumno correctamente asociados.

## R28 — Reserva manual

Debe entrar al mismo store y afectar los mismos totales.

---

# H. Datos de demo

## R29

Usar alumnos ficticios.

No cargar datos reales de menores.

Palmares Oriente:

- 15–25 reservas seed;
- distribuidas entre los tres turnos.

Palmares Central:

- suficientes datos mock para que una vista resumida parezca una operación real;
- no requiere segundo flujo completo.

---

# I. Diseño

## R30 — Dirección visual

- sobria;
- profesional;
- moderna;
- limpia;
- comercial;
- confiable.

Evitar:

- glassmorphism;
- gradientes fuertes;
- dashboards sobrecargados;
- apariencia de SaaS genérico.

### Apoderado
Mobile-first.

### Cocina
Tablet/desktop-first.

### Administración
Desktop-first.

---

# J. Fuera de alcance

## R31

No implementar:

- backend real;
- Supabase;
- autenticación real;
- pasarela real;
- conciliación bancaria;
- inventario;
- ERP;
- facturación;
- créditos;
- anulaciones complejas;
- multitenancy real;
- dos aplicaciones separadas.

---

# K. Resultado comercial

## R32

La demo debe permitir entender, sin explicación larga:

> Los apoderados reservan y pagan dentro del horario permitido; la plataforma sabe automáticamente a qué turno pertenece cada alumno según su casino y curso; Administración y Cocina reciben la información consolidada; y una misma plataforma puede administrar Palmares Oriente y Palmares Central.
