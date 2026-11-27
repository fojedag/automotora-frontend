# AutoMotors Frontend (`automotora-frontend`)

React + Vite + React Router + axios + Bootstrap.

1. `cp .env.example .env` (por defecto apunta a `http://localhost:8080/api/v1`)
2. `npm install`
3. `npm run dev` -> http://localhost:5173 (el backend debe estar corriendo)
4. `npm test` -> pruebas con Vitest

## Sesion y permisos

- `src/services/api.js`: axios con `baseURL`, interceptor que agrega `Authorization: Bearer <token>` y, ante un 401, renueva el token con `/auth/refresh` y repite la peticion.
- `src/context/AuthContext.jsx`: guarda `token`, `refreshToken` y `usuario` en `localStorage` (la sesion sobrevive al F5) y la valida contra `GET /usuarios/me` al cargar la app.
- `src/components/RutaProtegida.jsx` y `AdminLayout.jsx`: bloquean rutas y ocultan opciones segun el rol. La seguridad real la aplica el backend.
