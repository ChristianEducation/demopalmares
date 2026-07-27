# Tasks consolidados — Palmares v6

## Fase 0 — Auditoría
- [x] Leer `ALIMENTA_PROJECT_MEMORY.md`.
- [x] Ejecutar la demo Alimenta antes de modificar.
- [x] Identificar componentes reutilizables.
- [x] Mapear uso de `CycleId`.
- [x] Mapear hardcodes.
- [x] Mapear store/localStorage.
- [x] Confirmar lint/TypeScript/build inicial.

## Fase 1 — Modelo Palmares
- [x] Crear Palmares Oriente.
- [x] Crear Palmares Central.
- [x] Crear cursos 3° básico–IV medio.
- [x] Crear los 3 turnos.
- [x] Crear reglas `casino + curso → turno`.
- [x] Crear `getTurnForCourse`.
- [x] Crear `selectedCasinoId`.
- [x] Cambiar STORAGE_KEY.

## Fase 2 — Validar reglas
- [x] Oriente 3° → T1 12:15.
- [x] Oriente 5° → T1 12:15.
- [x] Oriente 6° → T2 13:00.
- [x] Oriente 8° → T2 13:00.
- [x] Oriente I–IV medio → T3 13:40.
- [x] Central 3° → T1 12:15.
- [x] Central 4° → T1 12:15.
- [x] Central 5° → T2 13:00.
- [x] Central 8° → T2 13:00.
- [x] Central I–IV medio → T3 13:40.
- [x] Validar especialmente 5° básico en ambos casinos.

## Fase 3 — Menú
- [x] Revisar URL entregada.
- [x] Incorporar los menús entregados para Oriente y Central desde sus PDF.
- [x] Verificar que cada sede muestre únicamente su menú correspondiente.
- [x] Mantener datos centralizados.

## Fase 4 — Branding
- [x] Eliminar Alimenta.
- [x] Eliminar Colegio Curimón.
- [x] Eliminar Tomás.
- [x] Aplicar identidad Palmares.
- [x] Añadir aviso demo.

## Fase 5 — Apoderado Oriente
- [x] Curso.
- [x] Alumno.
- [x] Derivar turno/hora.
- [x] Días.
- [x] Menú.
- [x] Corte.
- [x] Resumen.
- [x] Pago simulado.
- [x] Confirmación.
- [x] Persistencia.

## Fase 6 — Cocina Oriente
- [x] Producción de hoy.
- [x] T1 12:15.
- [x] T2 13:00.
- [x] T3 13:40.
- [x] Totales por menú.
- [x] Detalle por curso.

## Fase 7 — Multicasino Admin
- [x] Crear `Mis casinos`.
- [x] Mostrar Palmares Oriente.
- [x] Mostrar Palmares Central.
- [x] Ambos con CTA `Ver operación`.
- [x] Quitar cualquier texto `En construcción/En configuración`.
- [x] Reusar exactamente el mismo dashboard.
- [x] Central puede usar un resumen mock/referencial.
- [x] No duplicar lógica/páginas.

## Fase 8 — Admin reusable
- [x] Dashboard según `selectedCasinoId`.
- [x] Nombre del casino.
- [x] Totales por turno.
- [x] Listado.
- [x] Filtros.
- [x] Reserva manual.
- [x] Configuración.
- [x] Central usa su mapping correcto.

## Fase 9 — Consolidación
- [x] Reserva online Oriente actualiza Admin.
- [x] Reserva online Oriente actualiza Cocina.
- [x] Reserva manual usa mapping real.
- [x] Seed Central renderiza con sus reglas.

## Fase 10 — Limpieza
- [x] Sin `pago sin reserva`.
- [x] Sin ciclos como fuente de turno.
- [x] Sin créditos.
- [x] Sin anulaciones complejas.
- [x] Sin branding Alimenta.
- [x] Sin duplicación Oriente/Central.
- [x] Sin estados `En construcción`.

## Fase 11 — Técnica
- [x] `npm run lint`.
- [x] `npx tsc --noEmit`.
- [x] `npm run build`.
- [x] Consola limpia.
- [x] Sin secretos.
- [x] Sin requests reales de pago.

## Fase 12 — E2E
- [x] Reservar 5° básico en Oriente.
- [x] Confirmar T1 / 12:15.
- [x] Completar pago.
- [x] Ver reserva en Admin/Cocina.
- [x] Ir a `Mis casinos`.
- [x] Abrir Palmares Central.
- [x] Ver mismo dashboard reusable.
- [x] Confirmar Central 5° básico = T2 / 13:00.
- [x] Volver a Oriente.
- [x] Probar reserva manual.
- [x] Probar cutoff.

## Fase 13 — Convergencia
- [x] Completar `acceptance.md`.
- [x] Reemplazar el menú referencial con los PDF recibidos y documentar sus fuentes.
- [x] Confirmar que no hay duplicación.
- [x] Confirmar demo lista para mostrar.
