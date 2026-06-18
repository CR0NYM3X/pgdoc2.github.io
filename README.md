# 🐘 PgNexus

Explorador interactivo de parámetros de configuración de PostgreSQL. Convierte el manual denso de configuración en un workspace visual: tarjetas comparativas (Oficial vs. Comunidad), reglas de oro, anti-patrones, y un canvas de dependencias en tiempo real.

100% estático — sin backend, sin base de datos, alojado gratis en GitHub Pages.

## ✨ Qué incluye

- **Búsqueda por intención (⌘K / Ctrl+K):** escribe "optimizar memoria para lecturas lentas" en vez de buscar un nombre de parámetro exacto.
- **Hub central:** Objetivo, Regla de Oro (cuándo usar / cuándo NO), Ventajas/Desventajas, Batalla de Recomendaciones (Oficial vs. DBAs), Referencias.
- **Canvas de dependencias (React Flow):** clic en cualquier nodo conectado para saltar a ese parámetro al instante. Las relaciones de riesgo crítico se muestran con línea punteada roja animada.
- **5 parámetros reales y conectados entre sí:** `shared_buffers`, `work_mem`, `effective_cache_size`, `wal_buffers`, `max_connections`.
- **Diseño Google Cloud Console Dark Mode:** `#121212` / `#1E1E1E`, acentos en Google Blue, tipografía Roboto + Roboto Mono.

## 🚀 Cómo subir esto a GitHub y publicarlo (paso a paso)

### 1. Sube el código a un repositorio nuevo

```bash
cd pgnexus
git init
git add .
git commit -m "Initial commit: PgNexus"
git branch -M main
git remote add origin https://github.com/<TU-USUARIO>/pgnexus.git
git push -u origin main
```

> Reemplaza `<TU-USUARIO>` por tu usuario de GitHub. Si nombras el repo diferente a `pgnexus`, lee el paso 2.

### 2. Ajusta el `base` si tu repo no se llama `pgnexus`

Abre `vite.config.js` y cambia esta línea:

```js
base: '/pgnexus/',
```

- Si tu repositorio se llama `mi-repo` → usa `base: '/mi-repo/'`.
- Si vas a publicar en una página de usuario/organización (repo llamado `tu-usuario.github.io`) → usa `base: '/'`.

### 3. Activa GitHub Pages en el repositorio

1. Ve a tu repo en GitHub → **Settings** → **Pages**.
2. En "Build and deployment", selecciona **Source: GitHub Actions**.
3. Eso es todo. El workflow en `.github/workflows/deploy.yml` ya está incluido y se ejecutará automáticamente.

### 4. Listo

Cada `git push` a la rama `main` reconstruye y republica el sitio automáticamente. Tu sitio quedará disponible en:

```
https://<TU-USUARIO>.github.io/pgnexus/
```

(Puedes ver el progreso del deploy en la pestaña **Actions** de tu repo.)

## 💻 Desarrollo local

```bash
npm install
npm run dev
```

Abre `http://localhost:5173` en el navegador.

Para generar el build de producción manualmente:

```bash
npm run build
npm run preview
```

## 📁 Cómo agregar nuevos parámetros

1. Crea un archivo `nombre_parametro.json` en `public/data/parameters/` siguiendo el esquema de cualquier archivo existente (ej. `shared_buffers.json`).
2. Agrega una entrada correspondiente en `public/data/parameters/index.json` con un `priority` (orden en el sidebar).
3. Si quieres conectarlo a otros parámetros en el canvas, agrega objetos al array `dependencies` con `id`, `relation` (`"child"`, `"parent"` o `"warning"`) y `short_description` / `action`.
4. Asegúrate de que cualquier `id` referenciado en `dependencies` tenga su propio archivo `.json` — si no, el canvas mostrará un nodo roto al hacer clic.

No se necesita tocar código React: el fetch es dinámico y lee directamente de estos archivos.

## 🛠️ Stack técnico

- React 18 + Vite
- Tailwind CSS
- React Flow (canvas de dependencias)
- Datos estáticos en JSON, sin backend

## 📂 Estructura del proyecto

```
pgnexus/
├── .github/workflows/deploy.yml   # CI/CD a GitHub Pages
├── public/data/parameters/        # Toda la "base de datos" en JSON
│   ├── index.json                 # Índice ligero para el sidebar
│   ├── shared_buffers.json
│   ├── work_mem.json
│   └── ...
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── Hub.jsx
│   │   ├── DependencyCanvas.jsx
│   │   ├── CommandPalette.jsx
│   │   ├── Card.jsx
│   │   └── Chip.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── tailwind.config.js
├── vite.config.js
└── package.json
```
