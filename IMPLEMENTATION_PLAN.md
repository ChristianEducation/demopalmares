# Plan de implementación — Demo Palmares

## Principios

- Una sola plataforma para Palmares Oriente y Palmares Central.
- Vistas dinámicas reutilizables según `casinoId`.
- Demo 100% mock con persistencia local.
- Regla de dominio central: `casino + curso → turno → horario`.
- Palmares Oriente contiene el recorrido comercial completo.
- Palmares Central utiliza las mismas interfaces con configuración y seeds propios.

## Arquitectura

- `src/data/demo-data.ts`: casinos, cursos, reglas, alumnos, menú referencial y seeds.
- `src/lib/palmares-domain.ts`: helper único `getTurnForCourse` y regla de cutoff.
- `src/store/demo-store.tsx`: reservas online/manuales, configuración y persistencia.
- `src/components/operations-dashboard.tsx`: Administración reusable.
- `src/components/kitchen-dashboard.tsx`: Cocina reusable.
- `src/components/casino-settings.tsx`: configuración reusable.
- `src/app/panel/[casinoId]/**`: rutas compartidas por ambos casinos.

## Alcance

No incluye backend, multitenancy real, inventario, ERP, conciliación bancaria, autenticación ni pasarela real.
