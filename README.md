# simulacro-resortApp

Resumen breve
- Aplicación SPA (Vite) que simula la administración y consumo de un servicio de resort.
- Usa un `db.json` local (json-server) como backend simulado para usuarios y datos.

Instalación rápida
1. Instalar dependencias:

```bash
npm install
```

2. Ejecutar el frontend (Vite):

```bash
npm run dev
```

3. Levantar el servidor JSON (desde la raíz donde está `db.json`):

```bash
npx json-server --watch db.json --port 3001
```

Estructura principal (resumen)
- `index.html`, `vite.config.js`, `package.json` – configuración básica del proyecto.
- `src/main.js` – punto de entrada.
- `src/routers/router.js` – gestor de rutas por hash; redirige según sesión y rol.
- `src/views/` – vistas (login, register, dashboard, menu, orders, perfil, estadisticas, notFound).
- `src/api/services/auth.service.js` – funciones para autenticar y crear usuarios contra `json-server`.
- `src/utils/store.js` – helpers para guardar/leer datos de sesión en `localStorage`.
- `db.json` – datos usados por `json-server`.

Notas importantes
- Autenticación: `auth.service.js` consulta `http://localhost:3001/users?email=...&password=...`.
- Al iniciar sesión se guardan en `localStorage` las claves: `user-id`, `user-role`, `email-user`, `user-name`.
- El enrutador (`router.js`) aplica reglas sencillas:
  - Si no hay sesión, algunas rutas requieren autenticación y mostrarán `notFound`.
  - Redirecciones según rol (`admin` vs `visitante`) para evitar accesos no permitidos.

Cómo contribuir / probar
- Agregar usuarios en `db.json` o usar la vista de registro.
- Para depurar: abrir la consola y revisar requests a `http://localhost:3001`.

Contacto
- Este repositorio es un ejercicio/local; para cambios específicos indícame qué archivo quieres comentar o mejorar.
