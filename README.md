# Plataforma Palmares — Demo referencial

Demo comercial 100% mock para mostrar la reserva y operación de los casinos Palmares Oriente y Palmares Central desde una misma plataforma reusable.

## Ejecutar

```bash
npm ci
npm run dev
```

Abrir `http://localhost:3000`.

Con el servidor ejecutándose, la aceptación automatizada se puede repetir con:

```bash
npm run test:e2e
```

La validación técnica completa usa `npm run lint`, `npx tsc --noEmit` y `npm run build`.

## Recorridos principales

- `/apoderado`: reserva completa eligiendo Palmares Oriente o Palmares Central.
- `/panel/casinos`: selección entre Palmares Oriente y Palmares Central.
- `/panel/palmares-oriente`: Administración de Oriente.
- `/panel/palmares-oriente/cocina`: producción de Cocina en Oriente.
- `/panel/palmares-central`: la misma Administración con la configuración de Central.
- `/panel/palmares-central/cocina`: la misma vista de Cocina con los datos de Central.

## Naturaleza de la demo

- Sin backend, autenticación, base de datos ni pasarela real.
- Pago simulado localmente.
- Estado compartido mediante `localStorage["palmares-demo-state-v2"]`.
- Alumnos y reservas completamente ficticios.

## Menú

Los menús de la semana del 27 al 30 de julio fueron transcritos desde los documentos entregados:

- `Menu-oriente-27-julio.pdf` para Palmares Oriente.
- `Menu-central-27-julio.pdf` para Palmares Central (identificado como Palmares Santa Luisa dentro del PDF).

Cada sede conserva sus platos de fondo y alternativas hipocalóricas. Los valores informados son Full $4.500 y Estándar $4.000. Ensalada, postre y las condiciones operativas se muestran según los documentos fuente.

## Dependencias

El `npm ci` inicial informó 12 vulnerabilidades de severidad alta. Se documentan para revisión posterior; no se ejecutó `npm audit fix --force` ni se realizaron actualizaciones mayores para no desestabilizar la demo.
