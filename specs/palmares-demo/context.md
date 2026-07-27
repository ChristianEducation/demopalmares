# Contexto consolidado — Casinos Palmares

## 1. Necesidad confirmada por el prospecto

El prospecto explicó directamente que:

- quiere gestionar la **reserva de almuerzos**;
- actualmente recibe pagos/transferencias dentro de un horario;
- no todos los apoderados respetan ese horario;
- la información se va registrando en un **listado**;
- el listado depende del **curso**;
- según el curso corresponde un turno/horario de almuerzo;
- quiere que después de cierta hora **se bloquee la posibilidad de reservar**;
- busca una solución propia y no depender del arriendo de una app genérica.

## 2. Dos casinos confirmados

El prospecto administra:

1. **Palmares Oriente**
2. **Palmares Central**

La demo debe aprovechar este dato para mostrar una futura experiencia multicasino.

No se deben construir dos plataformas separadas.

## 3. Palmares Oriente — cursos y turnos reales

### Turno 1 — 12:15
- 3° básico
- 4° básico
- 5° básico

### Turno 2 — 13:00
- 6° básico
- 7° básico
- 8° básico

### Turno 3 — 13:40
- I medio
- II medio
- III medio
- IV medio

## 4. Palmares Central — cursos y turnos reales

### Turno 1 — 12:15
- 3° básico
- 4° básico

### Turno 2 — 13:00
- 5° básico
- 6° básico
- 7° básico
- 8° básico

### Turno 3 — 13:40
- I medio
- II medio
- III medio
- IV medio

## 5. Regla de dominio principal

La asignación NO debe depender de un ciclo genérico.

La regla correcta es:

```text
Casino + Curso → Turno → Horario
```

Caso crítico:

```text
5° básico + Palmares Oriente
→ Turno 1
→ 12:15
```

```text
5° básico + Palmares Central
→ Turno 2
→ 13:00
```

## 6. Menú

Fuente indicada por Christian:

`https://www.palmaresoriente.cl/presentacion-casino-colegio-menu-casino/`

Esta URL debe tratarse como fuente de verdad para el menú actual de Palmares Oriente.

Reglas:

- revisar el contenido actual antes de cargar el menú;
- no inventar platos, categorías o precios como si fueran reales;
- si técnicamente no es posible recuperar el contenido, usar placeholders claramente mock;
- dejar `TODO_MENU_REAL` en ese caso;
- mantener el menú en una configuración central fácil de reemplazar.

## 7. Flujo propuesto

### Apoderado

```text
Palmares Oriente
→ Curso
→ Alumno
→ Día(s)
→ Menú
→ Resumen
→ Pago online simulado
→ Confirmación
```

La plataforma deriva:

```text
Casino + Curso
→ Turno
→ Horario
```

### Administración

```text
Mis casinos
├── Palmares Oriente
└── Palmares Central
```

Ambos usan la misma interfaz reusable.

### Cocina

```text
Producción de hoy
→ Total general
→ Turno 1 / 12:15
→ Turno 2 / 13:00
→ Turno 3 / 13:40
→ Detalle por curso/menú
```

## 8. Multicasino — intención comercial

La demo debe permitir que el prospecto entienda:

> “En una plataforma real, puedo entrar con una sola cuenta, ver mis dos casinos y administrar cada operación de forma independiente, manteniendo la misma estructura de trabajo.”

Para lograrlo:

- `Mis casinos` muestra ambos;
- ambos deben verse como operaciones reales disponibles;
- no usar estados de construcción/configuración;
- Central puede abrir una vista resumida usando los mismos componentes;
- no duplicar código;
- no simular infraestructura multitenant real.

## 9. Pago

El pago debe ser **100% simulado**.

No usar proveedor real.

No existe el concepto de `pago sin reserva asociada`.

En el flujo nuevo:

**pago + reserva + alumno + curso + casino forman parte de la misma operación.**

## 10. Reserva manual

Administración puede incluir:

`+ Agregar reserva manual`

Sirve para excepciones autorizadas.

Debe:

- usar el mismo modelo;
- respetar `casino + curso → turno`;
- aparecer en el mismo listado;
- impactar los mismos totales.

## 11. Naturaleza de la demo

La demo es una **propuesta visual funcional**.

No significa que estén cerrados:

- proveedor de pago;
- precios;
- autenticación;
- infraestructura;
- permisos;
- reglas definitivas;
- alcance productivo;
- detalles finales de ambos casinos.
