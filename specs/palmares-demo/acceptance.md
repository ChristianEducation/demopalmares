# Acceptance consolidado — Palmares v6

## Gate 1 — Casinos

- [x] Existe Palmares Oriente.
- [x] Existe Palmares Central.
- [x] Ambos aparecen en `Mis casinos`.
- [x] Ninguno dice `En construcción`.
- [x] Ninguno dice `En configuración`.

## Gate 2 — Misma plataforma

- [x] Oriente y Central usan la misma vista reusable.
- [x] Cambiar de casino cambia contexto/datos.
- [x] No existen dos implementaciones duplicadas.
- [x] Se entiende visualmente que una sola plataforma puede administrar ambos.

## Gate 3 — Oriente

- [x] 3°–5° → T1 / 12:15.
- [x] 6°–8° → T2 / 13:00.
- [x] I–IV medio → T3 / 13:40.

## Gate 4 — Central

- [x] 3°–4° → T1 / 12:15.
- [x] 5°–8° → T2 / 13:00.
- [x] I–IV medio → T3 / 13:40.

## Gate 5 — Caso diferencial

- [x] Oriente + 5° = T1 / 12:15.
- [x] Central + 5° = T2 / 13:00.

No declarar convergencia si falla.

## Gate 6 — Apoderado

- [x] Curso.
- [x] Alumno.
- [x] Turno derivado.
- [x] Horario derivado.
- [x] Días.
- [x] Menú.
- [x] Cutoff.
- [x] Pago simulado.
- [x] Confirmación.

## Gate 7 — Cocina

- [x] Totales por turno.
- [x] Horarios correctos.
- [x] Detalle por curso.
- [x] Nueva reserva impacta inmediatamente.

## Gate 8 — Administración

- [x] `Mis casinos`.
- [x] Dashboard reusable.
- [x] Listado.
- [x] Filtros.
- [x] Reserva manual.
- [x] Configuración.
- [x] El nombre/contexto cambia según el casino.

## Gate 9 — Menú

- [x] PDF de Palmares Oriente transcrito y asociado a Oriente.
- [x] PDF de Palmares Central transcrito y asociado a Central.
- [x] No se mezclan menús entre sedes ni se presenta contenido inventado como real.

## Gate 10 — Persistencia

- [x] Nueva STORAGE_KEY.
- [x] No hidrata Alimenta.
- [x] Reserva/confirmación/Admin/Cocina comparten estado.

## Gate 11 — Demo

- [x] Aviso referencial.
- [x] Pago claramente simulado.
- [x] No se presenta como producto terminado.
- [x] Se comunica capacidad multicasino sin afirmar backend multitenant real.

## Gate 12 — Scope

- [x] Sin backend real.
- [x] Sin pasarela real.
- [x] Sin multitenancy real.
- [x] Sin dos apps separadas.
- [x] Sin ERP/inventario.
- [x] Sin créditos/anulaciones complejas.

## Gate 13 — Calidad

- [x] Mobile Apoderado.
- [x] Cocina legible.
- [x] Admin limpio.
- [x] lint.
- [x] TypeScript.
- [x] build.
- [x] consola sin errores relevantes.
- [x] sin secretos.
- [x] sin branding Alimenta.

# CONVERGENCIA

La demo queda lista únicamente si demuestra:

> Una misma plataforma puede administrar Palmares Oriente y Palmares Central. Cada casino conserva sus propias reglas de cursos y turnos, mientras reservas, pagos, Administración y Cocina utilizan la misma estructura de producto.

- [x] **CONVERGED / LISTA PARA MOSTRAR**
