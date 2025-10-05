# ⚡ Patients App

## Cómo correrlo
```bash
npm install
npm run dev   # http://localhost:5173
```

## Stack (sin UI libs)
- React 18 + Vite + TypeScript
- Estado: Context + useReducer
- Formularios/validación: react-hook-form + zod
- Tests: Vitest + Testing Library

## Qué hace (y cómo probar rápido)
- Lista pacientes desde MockAPI → cards.
- Cada card se expande/contrae con transición.
- Agregar/Editar abre modal con validación (nombre requerido, etc.).
- No hay persistencia real: se simula y se actualiza el estado local.
- Toasts para feedback.

## Features
- Búsqueda/filtrado por nombre, descripción, sitio e ID
- Orden: Nombre (A–Z/Z–A) y Fecha (nuevos/antiguos)
- Paginación configurable: 8 / 16 / 24 / 32
- Modal accesible (focus trap, ESC, overlay) y toasts
- Fallback de avatar si la imagen falla

## API
- GET `https://63bedcf7f5cfc0949b634fc8.mockapi.io/users`

## Decisiones técnicas (resumen)
- Estado: Context + useReducer (simple, predecible, testable)
- Validación: zod + react-hook-form (DX + type‑safety)
- HTTP: fetch + AbortController (timeout/errores)
- Estilos: CSS Modules (scoping sin dependencias de UI)
- Pruebas: Vitest + Testing Library (1 test de ejemplo)

## Scripts útiles
```bash
npm run dev      # dev server
npm run build    # compila
npm run preview  # sirve el build
npm run test     # tests
npm run lint     # eslint
npm run format   # prettier
```

## Criterios de aceptación (check rápido)
- Dev server y build sin errores
- Lista visible, expand/collapse OK
- Agregar/Editar valida nombre y muestra toast
- Búsqueda, orden y paginación operativas
- Accesibilidad básica: teclado y ESC cierran modal
- Tests corren y pasan: `npm run test`

## Estructura mínima
```
src/
├── api/              # fetch + zod
├── components/       # Modal, Toast, PatientCard, PatientList, PatientForm
├── hooks/            # useFetchPatients
├── store/            # context + reducer
├── types/            # schemas y tipos
└── test/             # setup + un test de ejemplo
```
