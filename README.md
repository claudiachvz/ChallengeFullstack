# 📝 Challenger Notes - Fullstack Application

Aplicación fullstack de gestión de notas con etiquetas y categorías, construida con Node.js y React.

## 🚀 Estructura del Proyecto

```
Challenger fullstack/
├── backend/          # API REST (Node.js + Express + Sequelize)
│   ├── src/
│   │   ├── controllers/    # Controladores de rutas
│   │   ├── models/         # Modelos de datos (Note, Tag, Category)
│   │   ├── repositories/   # Capa de acceso a datos
│   │   ├── services/       # Lógica de negocio
│   │   ├── app.js         # Configuración de Express
│   │   ├── index.js       # Punto de entrada
│   │   └── sync.js        # Sincronización de base de datos
│   ├── data/              # Base de datos SQLite
│   └── package.json
│
├── frontend/         # SPA React con Vite
│   ├── src/
│   │   ├── App.jsx        # Componente principal
│   │   ├── api.js         # Cliente API
│   │   ├── main.jsx       # Punto de entrada
│   │   └── styles.css     # Estilos
│   ├── index.html
│   └── package.json
│
├── start.sh          # Script de inicio (Linux/macOS)
├── start.ps1         # Script de inicio (Windows)
└── README.md
```

## 💻 Requisitos Previos

- **Node.js** 18.x o superior
- **npm** 9.x o superior
- Sistema operativo: Windows, Linux o macOS

## 🔧 Instalación y Ejecución

### Windows (PowerShell)

```powershell
# Desde la raíz del proyecto
.\start.ps1
```

### Linux / macOS (Bash)

```bash
# Desde la raíz del proyecto
chmod +x start.sh
./start.sh
```

### Instalación Manual

```bash
# Instalar dependencias del backend
cd backend
npm install

# Sincronizar base de datos
node src/sync.js

# Iniciar backend (puerto 3000)
npm start

# En otra terminal, instalar dependencias del frontend
cd ../frontend
npm install

# Iniciar frontend (puerto 5173)
npm run dev
```

### Acceso a la Aplicación

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **Health Check**: http://localhost:3000/

## 📚 API REST - Endpoints

### Notas

| Método | Endpoint | Descripción | Body |
|--------|----------|-------------|------|
| `GET` | `/api/notes` | Listar notas | Query params: `archived`, `tag`, `category` |
| `GET` | `/api/notes/:id` | Obtener nota por ID | - |
| `POST` | `/api/notes` | Crear nota | `{ title, content, tags: [], categories: [] }` |
| `PUT` | `/api/notes/:id` | Actualizar nota | `{ title, content, tags: [], categories: [] }` |
| `DELETE` | `/api/notes/:id` | Eliminar nota | - |
| `PATCH` | `/api/notes/:id/archive` | Archivar/desarchivar | `{ archived: true/false }` |

### Ejemplos de uso

**Crear nota con tags y categorías:**
```json
POST /api/notes
{
  "title": "Mi primera nota",
  "content": "Contenido de ejemplo",
  "tags": ["importante", "trabajo"],
  "categories": ["personal", "ideas"]
}
```

**Filtrar notas por categoría:**
```
GET /api/notes?category=personal
```

**Listar notas archivadas con tag específico:**
```
GET /api/notes?archived=true&tag=importante
```

## ✨ Características Implementadas

### ✅ Fase 1 - Funcionalidad Básica
- ✔️ Crear notas con título y contenido
- ✔️ Listar todas las notas
- ✔️ Actualizar notas existentes
- ✔️ Eliminar notas
- ✔️ Archivar y desarchivar notas
- ✔️ Filtrar notas archivadas vs activas

### ✅ Fase 2 - Tags y Categorías
- ✔️ Agregar/remover **tags** a las notas
- ✔️ Filtrar notas por tag
- ✔️ Agregar/remover **categorías** a las notas
- ✔️ Filtrar notas por categoría
- ✔️ Interfaz visual con chips de colores (azul para tags, verde para categorías)

## 🛠️ Stack Tecnológico

### Backend
- **Node.js** - Entorno de ejecución
- **Express** 4.21.0 - Framework web
- **Sequelize** 6.35.2 - ORM para base de datos
- **SQLite3** 5.1.7 - Base de datos
- **body-parser** 1.20.3 - Parseo de JSON
- **CORS** 2.8.5 - Habilitación de CORS

### Frontend
- **React** 18.2.0 - Librería UI
- **Vite** 6.0.0 - Build tool y dev server
- **@vitejs/plugin-react** 4.0.0 - Plugin de React para Vite

## 🗄️ Modelo de Datos

### Entidades

**Note (Nota)**
- `id`: Integer (PK, Auto-increment)
- `title`: String (Required)
- `content`: Text (Optional)
- `archived`: Boolean (Default: false)
- `createdAt`, `updatedAt`: Timestamp

**Tag (Etiqueta)**
- `id`: Integer (PK, Auto-increment)
- `name`: String (Unique, Required)

**Category (Categoría)**
- `id`: Integer (PK, Auto-increment)
- `name`: String (Unique, Required)

### Relaciones
- Note ↔ Tag: Many-to-Many (tabla intermedia: `NoteTags`)
- Note ↔ Category: Many-to-Many (tabla intermedia: `NoteCategories`)

## 🎨 Interfaz de Usuario

- **Formulario de creación**: Campos para título, contenido, tags y categorías (separados por comas)
- **Lista de notas**: Visualización con título, contenido, tags (chips azules) y categorías (chips verdes)
- **Controles de filtrado**: 
  - Checkbox para mostrar/ocultar archivadas
  - Input de filtro por tag
  - Input de filtro por categoría
  - Botón Clear para limpiar filtros
- **Acciones por nota**: 
  - Archive/Unarchive
  - Delete

## 🔒 Seguridad

- ✅ Dependencias actualizadas sin vulnerabilidades críticas
- ✅ CORS habilitado
- ✅ Validación de datos en backend
- ✅ Manejo adecuado de errores

## 📝 Scripts Disponibles

### Backend
```bash
npm start      # Iniciar servidor en producción
npm run dev    # Iniciar con nodemon (desarrollo)
npm run migrate # Sincronizar base de datos
```

### Frontend
```bash
npm run dev     # Servidor de desarrollo
npm run build   # Build para producción
npm run preview # Preview del build
```

## 🐛 Solución de Problemas

### Error: Puerto en uso
Si el puerto 3000 o 5173 está ocupado:
```bash
# Windows
taskkill /F /IM node.exe

# Linux/macOS
killall node
```

### Base de datos corrupta
Para resetear la base de datos:
```bash
cd backend
rm -f data/database.sqlite  # Linux/macOS
# o
Remove-Item data/database.sqlite  # Windows

node src/sync.js
```

## 📄 Licencia

Proyecto de ejercicio educativo - Challenger Fullstack

---
