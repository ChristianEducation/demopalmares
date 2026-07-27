# Palmares Demo — Spec consolidado FINAL v6

## Objetivo

Construir una demo comercial **100% mock**, sobria, profesional y moderna para los casinos Palmares, reutilizando la base útil de Alimenta y adaptándola a la operación real explicada por el prospecto.

La demo debe mostrar con claridad cómo una misma plataforma podría administrar **Palmares Oriente** y **Palmares Central**, sin construir dos aplicaciones separadas.

## Leer en este orden

1. `ALIMENTA_PROJECT_MEMORY.md`
2. `context.md`
3. `requirements.md`
4. `design.md`
5. `tasks.md`
6. `acceptance.md`

## Flujo de trabajo

**Contexto → Requisitos → Diseño → Tareas → Implementación → Validación**

## Historia central

**Apoderado reserva → paga online en una pasarela simulada → la reserva queda asociada al alumno y curso → el sistema deriva automáticamente el turno y horario correspondiente → después de la hora límite no se puede reservar → Administración y Cocina reciben automáticamente la información del día.**

## Multicasino — decisión cerrada

La demo debe comunicar que **una misma plataforma puede administrar los dos casinos**:

- Palmares Oriente
- Palmares Central

NO mostrar textos como:
- `En construcción`
- `En configuración`
- `Próximamente`

NO construir una segunda aplicación.

La arquitectura visual debe demostrar:

```text
Plataforma Palmares
→ Mis casinos
   → Palmares Oriente
   → Palmares Central
```

Ambos casinos deben usar **el mismo diseño, los mismos componentes y la misma lógica reusable**, cambiando únicamente su contexto/configuración.

### Alcance demo

- Palmares Oriente será el recorrido principal y debe estar completamente preparado para la presentación.
- Palmares Central puede mostrar una **vista resumida/referencial** usando exactamente la misma interfaz reusable.
- No duplicar páginas ni lógica para Central.
- No crear multitenancy/backend real.
- La intención es mostrar cómo funcionaría la plataforma real si ambos casinos fueran administrados desde una misma cuenta.

## Aviso

Mostrar de manera discreta:

> Demo referencial. Los flujos y detalles definitivos se ajustan según la operación de cada casino.
