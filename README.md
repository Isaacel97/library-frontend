# Library Frontend — Next.js + Tailwind + TypeScript

Frontend para la prueba técnica de gestión de libros. Implementado con Next.js (App Router v15), TypeScript, Tailwind CSS, React Hook Form + Zod, TanStack Query y react-hot-toast.

Estado: funcional — CRUD en la UI, integración con backend (API REST), validación y toasts.

---

## Stack principal
- Next.js 15 (App Router) + TypeScript  
- Tailwind CSS (UI responsiva)  
- react-hook-form + zod (validación de formularios)  
- @tanstack/react-query (fetch/cache)  
- axios (cliente HTTP)  
- react-hot-toast (notificaciones)  
- uuid (ids temporales de filas)  

---

## Requisitos
- Node.js 20+  
- pnpm (package manager) 
- Backend disponible y accesible (ver `NEXT_PUBLIC_API_URL`)

---

## Variables de entorno
Crea un archivo `.env.local` en la raíz del proyecto frontend con al menos:

```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

- NEXT_PUBLIC_API_URL: URL pública/loca del backend (ej. http://localhost:3001)

---

## Instalación y desarrollo local

Instalar dependencias:
```bash
pnpm install
```

Iniciar en modo desarrollo:
```bash
pnpm dev
```

Abrir en el navegador:
```
http://localhost:3000
```

Construcción y despliegue:
```bash
pnpm build
pnpm start
```

Scripts útiles (package.json):
- `dev` — modo desarrollo (Next.js)
- `build` — build de producción
- `start` — iniciar servidor de producción
- `lint` — ejecutar eslint

---

## Cómo usar / flujo principal
- Sección superior: CRUD — botón "+" añade fila editable. Cada fila tiene inputs: Autor, Título, Precio; botones Guardar y Eliminar fila.  
- Guardar: si el libro no existe, lo crea; si existe (author + title) actualiza precio.  
- Eliminar fila: elimina la fila local y, si existía en la API, elimina el registro persistido.  
- Sección inferior: lista persistida de libros y total (formato moneda USD con Intl.NumberFormat('en-US') — ej. $12,345.67). El total se recalcula tras crear/editar/eliminar.

---

## API (contrato que consume)
El frontend espera la API con estos endpoints:

- GET `${NEXT_PUBLIC_API_URL}/books` → `Book[]`
- POST `${NEXT_PUBLIC_API_URL}/books` → upsert por (author + title). Body: `{ author: string, title: string, price: number }`
- PUT `${NEXT_PUBLIC_API_URL}/books/:id` → actualizar libro
- DELETE `${NEXT_PUBLIC_API_URL}/books/:id` → eliminar libro

Ejemplos curl (usar tu `NEXT_PUBLIC_API_URL`):
```bash
# listar
curl -s ${NEXT_PUBLIC_API_URL}/books | jq

# upsert
curl -X POST ${NEXT_PUBLIC_API_URL}/books \
  -H "Content-Type: application/json" \
  -d '{"author":"J.K. Rowling","title":"HP 1","price":245.69}'

# update
curl -X PUT ${NEXT_PUBLIC_API_URL}/books/<ID> \
  -H "Content-Type: application/json" \
  -d '{"price":199.99}'

# delete
curl -X DELETE ${NEXT_PUBLIC_API_URL}/books/<ID>
```

El frontend muestra toasts con mensajes que provengan de `error.response?.data?.message` cuando el backend devuelve errores controlados (400/404).

---

## UX / accesibilidad y responsividad
- Inputs y filas optimizados para mobile (stacked) y desktop (inline).
- BookList muestra tabla en desktop y tarjetas en mobile.
- Precios alineados a la derecha y total visible.
- Botón "+" destacado.
- Inputs numéricos bloquean ingreso de `-` y clampean valores negativos.

---

## Calidad y recomendaciones
- Linter: ESLint (script `lint`). Ejecutar antes de commits.
- Type-check: `tsc --noEmit` (añadir script si deseas).
- Tests: actualmente no hay tests frontend en el repo
- CI: agregar pipeline (GitLab CI o GitHub Actions) para `install → lint → type-check → build → test`.

---

## Deploy
- Recomendado: Vercel para frontend (configurar `NEXT_PUBLIC_API_URL` en variables del proyecto).  
- Asegúrate que la API backend esté desplegada con CORS configurado al dominio del frontend.

---

## Estructura destacada del repo
- `src/app` — rutas (layout, page, providers, api wrapper)
- `src/components` — BookFormRow, BookList, Footer
- `src/utils/types.ts` — tipo Book y formatPrice
- `public/`, `styles/` — assets y css

---

## Decisiones y supuestos
- Genero `id` local con `uuid()` para filas nuevas; ID real lo asigna el backend (cuid()).
- Upsert implementado en backend por `author + title`.
- Price se maneja como number (frontend convierte input con `valueAsNumber`) y backend valida `price` numérico.
- No hay autenticación (requisito del ejercicio).

---

## Archivos a revisar / checklist final
- `.env.local` con `NEXT_PUBLIC_API_URL`
- `src/app/api.ts` — funciones HTTP devuelven `res.data`
- `src/app/providers.tsx` — QueryClientProvider (cliente) en client component
- `src/app/layout.tsx` — incluir `<Toaster />` o `<Footer />` si quieres global
- `src/components/BookFormRow.tsx`, `BookList.tsx` — UX y validaciones

---

## Contribuciones
Desarrollador: Isaac Candelario

---