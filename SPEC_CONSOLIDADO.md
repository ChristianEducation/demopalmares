# SPEC CONSOLIDADO — PALMARES DEMO v6

Este archivo resume el spec final para comenzar.

## Fuente técnica obligatoria

Antes de implementar, leer:

`ALIMENTA_PROJECT_MEMORY.md`

## Decisiones cerradas

1. Demo 100% mock.
2. Reutilizar Alimenta.
3. Palmares Oriente + Palmares Central.
4. No construir dos aplicaciones.
5. Misma interfaz reusable para ambos casinos.
6. No mostrar `En construcción`, `En configuración` ni `Próximamente`.
7. El admin debe permitir `Mis casinos → Ver operación`.
8. Oriente es el recorrido principal completamente preparado.
9. Central usa la misma interfaz con su propia configuración y puede mostrar una vista resumida.
10. Regla de turno: `casino + curso → turno → horario`.
11. Oriente:
   - 3°–5° → 12:15
   - 6°–8° → 13:00
   - I–IV medio → 13:40
12. Central:
   - 3°–4° → 12:15
   - 5°–8° → 13:00
   - I–IV medio → 13:40
13. Caso crítico: 5° básico cambia de turno según casino.
14. Menú desde:
   `https://www.palmaresoriente.cl/presentacion-casino-colegio-menu-casino/`
15. Pago simulado.
16. Hora límite configurable.
17. Reserva manual como excepción.
18. Apoderado + Cocina + Administración.
19. No backend/Supabase/pasarela real/multitenancy real.
20. No declarar lista hasta completar `acceptance.md`.

## Prompt recomendado para Codex

Lee primero `ALIMENTA_PROJECT_MEMORY.md` y después `specs/palmares-demo/START_HERE.md`.

Implementa el spec completo por fases siguiendo `context.md`, `requirements.md`, `design.md` y `tasks.md`.

No inventes reglas no confirmadas. Reutiliza la arquitectura y componentes útiles de Alimenta, pero elimina toda lógica/branding que no corresponda.

La plataforma debe modelar Palmares Oriente y Palmares Central como dos operaciones dentro de una misma interfaz reusable. No crees dos aplicaciones ni dos dashboards duplicados. En `Mis casinos`, ambos deben aparecer disponibles con `Ver operación`; no uses textos como `En construcción`, `En configuración` o `Próximamente`.

Palmares Oriente debe quedar como recorrido principal completo. Palmares Central puede usar la misma interfaz con una vista resumida y sus reglas reales, únicamente para demostrar cómo funcionaría una plataforma multicasino real.

No declares la demo terminada hasta completar todos los gates de `acceptance.md` y dejar el estado `CONVERGED / LISTA PARA MOSTRAR`.
