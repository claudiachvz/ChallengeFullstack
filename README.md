# Challenger Notes: aplicación full stack de notas

Aplicación de gestión de notas con etiquetas (tags) y categorías. Backend con una API REST en Node.js + Express + Sequelize (SQLite) y frontend SPA en React + Vite.

## Estructura del proyecto

```
.
├── backend/               # API REST (Node.js + Express + Sequelize)
│   ├── src/
│   │   ├── controllers/   # Rutas HTTP
│   │   ├── services/      # Lógica de negocio
│   │   ├── repositories/  # Acceso a datos
│   │   ├── models/        # Note, Tag, Category
│   │   ├── app.js         # Configuración de Express
│   │   ├── index.js       # Punto de entrada
│   │   └── sync.js        # Crea las tablas si no existen
│   ├── data/              # Base de datos SQLite (se genera, no se sube)
│   └── package.json
├── frontend/              # SPA React + Vite
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js         # Cliente de la API
│   │   └── main.jsx
│   └── package.json
├── start.sh               # Arranque en Linux/macOS
└── start.ps1              # Arranque en Windows
```

El backend sigue una arquitectura en capas: controlador → servicio → repositorio → modelo.

## Requisitos

- Node.js 18 o superior
- npm 9 o superior

## Instalación y ejecución

**Linux / macOS**

```bash
chmod +x start.sh
./start.sh
```

**Windows (PowerShell)**

```powershell
.\start.ps1
```

**Manual**

```bash
cd backend
npm install
npm run migrate      # crea la base de datos SQLite
npm start            # API en http://localhost:3000

# en otra terminal
cd frontend
npm install
npm run dev          # web en http://localhost:5173
```

| Servicio | URL |
|---|---|
| Frontend | http://localhost:5173 |
| API | http://localhost:3000/api |
| Health check | http://localhost:3000/ → `{ "ok": true }` |

El frontend usa `http://localhost:3000/api` por defecto; se puede cambiar con la variable `VITE_API_BASE`.

## API REST

### Endpoints de notas

| Método | Endpoint | Descripción | Body / parámetros |
|--------|----------|-------------|------|
| `GET` | `/api/notes` | Listar notas | Query: `archived`, `tag`, `category` |
| `GET` | `/api/notes/:id` | Obtener una nota | - |
| `POST` | `/api/notes` | Crear nota | `{ title, content, tags: [], categories: [] }` |
| `PUT` | `/api/notes/:id` | Actualizar nota | `{ title, content, tags: [], categories: [] }` |
| `DELETE` | `/api/notes/:id` | Eliminar nota | - |
| `PATCH` | `/api/notes/:id/archive` | Archivar / desarchivar | `{ archived: true/false }` |

Notas sobre el comportamiento:

- `GET /api/notes` devuelve por defecto las notas **activas**; con `archived=true`, las archivadas.
- `tag` y `category` se combinan con `archived`, pero no entre sí (si llegan los dos, se filtra por `tag`).
- `title` es obligatorio al crear: sin él la API responde `400 { "error": "title required" }`.
- Una nota que no existe devuelve `404 { "error": "not found" }`.

### Respuestas esperadas

| Petición | Código |
|---|---|
| Crear nota | `201 Created` |
| Crear nota sin `title` | `400 Bad Request` |
| Consultar, actualizar o archivar | `200 OK` |
| Eliminar | `204 No Content` |
| Id inexistente (GET, PUT, PATCH) | `404 Not Found` |

## Cómo probar la API

Con el backend arrancado en el puerto 3000:

```bash
# Health check
curl http://localhost:3000/

# Crear una nota con tags y categorías (201)
curl -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title":"Mi primera nota","content":"Contenido de ejemplo","tags":["importante","trabajo"],"categories":["personal"]}'

# Crear sin título (400)
curl -i -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"content":"sin título"}'

# Listar notas activas
curl http://localhost:3000/api/notes

# Obtener la nota 1
curl http://localhost:3000/api/notes/1

# Actualizar la nota 1 (reemplaza tags y categorías)
curl -X PUT http://localhost:3000/api/notes/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Nota editada","content":"Nuevo contenido","tags":["importante"],"categories":["personal"]}'

# Archivar la nota 1
curl -X PATCH http://localhost:3000/api/notes/1/archive \
  -H "Content-Type: application/json" \
  -d '{"archived":true}'

# Filtrar archivadas por tag o por categoría
curl "http://localhost:3000/api/notes?archived=true&tag=importante"
curl "http://localhost:3000/api/notes?archived=true&category=personal"

# Eliminar la nota 1 (204) y comprobar que ya no existe (404)
curl -i -X DELETE http://localhost:3000/api/notes/1
curl -i http://localhost:3000/api/notes/1
```

## Funcionalidades

**Fase 1: notas**
- Crear, listar, editar y eliminar notas
- Archivar y desarchivar
- Ver notas activas o archivadas

**Fase 2: tags y categorías**
- Asignar varios tags y categorías a cada nota (se crean si no existen)
- Filtrar por tag o por categoría
- Chips de colores en la interfaz: azul para tags, verde para categorías

## Interfaz

- Formulario de creación: título, contenido, tags y categorías separados por comas
- Lista de notas con sus tags y categorías
- Filtros: casilla para ver archivadas, filtro por tag, filtro por categoría y botón para limpiar
- Acciones por nota: archivar / desarchivar y eliminar

## Modelo de datos

| Entidad | Campos |
|---|---|
| Note | `id` (PK), `title` (obligatorio), `content`, `archived` (por defecto `false`), `createdAt`, `updatedAt` |
| Tag | `id` (PK), `name` (único) |
| Category | `id` (PK), `name` (único) |

Relaciones muchos a muchos: Note ↔ Tag (tabla `NoteTags`) y Note ↔ Category (tabla `NoteCategories`).

## Stack

- **Backend:** Node.js, Express 4, Sequelize 6, SQLite3, CORS
- **Frontend:** React 18, Vite 6

## Scripts

| Carpeta | Comando | Qué hace |
|---|---|---|
| backend | `npm start` | Arranca la API |
| backend | `npm run dev` | Arranca la API con nodemon |
| backend | `npm run migrate` | Crea las tablas si no existen |
| frontend | `npm run dev` | Servidor de desarrollo |
| frontend | `npm run build` | Build de producción |
| frontend | `npm run preview` | Sirve el build |

## Solución de problemas

**Puerto ocupado (3000 o 5173):** cierra el proceso que lo usa o cambia el puerto del backend con `PORT=3001 npm start`.

**Reiniciar la base de datos:**

```bash
cd backend
rm -f data/database.sqlite
npm run migrate
```

## Licencia

Proyecto de ejercicio educativo.
