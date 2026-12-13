# Miguni — Gestión de Eventos Universitarios

Aplicación web desarrollada con **React** y **Vite** para la gestión integral de eventos académicos universitarios (conferencias, talleres y seminarios), registro de participantes (estudiantes y docentes) y control de inscripciones con cupos, consumiendo una API REST simulada mediante `json-server`.

## Funcionalidades principales

- **Gestión de eventos:** registro con validaciones, visualización en tarjetas responsivas, búsqueda por título, filtros por tipo y rango de fechas, edición precargada, detalle completo y eliminación con confirmación modal (eliminando también sus inscripciones asociadas).
- **Gestión de participantes:** registro de estudiantes y docentes con validación de correo único y listado completo.
- **Gestión de inscripciones:** inscripción desde el detalle del evento evitando duplicados y controlando el cupo disponible, además de cancelación con confirmación modal.
- **Manejo centralizado de errores:** interceptores de Axios con mensajes claros en español ante fallos de red o respuestas HTTP (`404`, `500`).
- **Tema claro y oscuro:** modo claro por defecto y botón en la barra de navegación para alternar, con la preferencia guardada en `localStorage`.

## Requisitos previos

- Node.js 18 o superior
- npm 9 o superior

## Instalación y ejecución

1. Instalar las dependencias del proyecto:
   ```bash
   npm install
   ```

2. Configurar la variable de entorno copiando `.env.example` a `.env`:
   - En Windows (PowerShell o CMD):
     ```powershell
     copy .env.example .env
     ```
   - En Linux/macOS:
     ```bash
     cp .env.example .env
     ```

3. Iniciar el backend simulado (`json-server`) en una terminal:
   ```bash
   npm run api
   ```
   Disponible en `http://localhost:3000`.

4. Iniciar la aplicación web en otra terminal:
   ```bash
   npm run dev
   ```
   Disponible en `http://localhost:5173`.

## Scripts disponibles

| Script | Comando | Descripción |
|---|---|---|
| `dev` | `vite` | Inicia el servidor de desarrollo frontend. |
| `api` | `json-server --watch mock-api/db.json --port 3000` | Levanta la API REST simulada con los datos iniciales. |
| `build` | `vite build` | Genera el paquete optimizado para producción en `dist/`. |
| `test` | `jest` | Ejecuta las pruebas unitarias, de componentes, servicios e integración. |

## Pruebas

El proyecto incluye pruebas unitarias (utilidades), de componentes, de servicios (Axios mockeado) y de integración (páginas con servicios mockeados).

```bash
npm test
```

Para generar el reporte de cobertura:

```bash
npm test -- --coverage
```

Los casos funcionales y su verificación se documentan en:

- [`docs/casos_prueba.md`](docs/casos_prueba.md)
- [`docs/resultados_pruebas.txt`](docs/resultados_pruebas.txt)

## Rutas de la aplicación

| Ruta | Vista |
|---|---|
| `/` | Inicio: listado de eventos con búsqueda y filtros |
| `/eventos/nuevo` | Formulario para registrar un nuevo evento |
| `/eventos/:id` | Detalle del evento, lista de inscritos e inscripción |
| `/eventos/:id/editar` | Edición de un evento existente |
| `/participantes` | Registro y listado de participantes |
| `/*` | Página de error 404 |

## Estructura del proyecto

```
miguni/
├── docs/
│   ├── casos_prueba.md
│   └── resultados_pruebas.txt
├── mock-api/
│   └── db.json
├── src/
│   ├── __tests__/
│   ├── api/
│   │   └── axiosConfig.js
│   ├── components/
│   │   ├── comunes/
│   │   ├── eventos/
│   │   ├── inscripciones/
│   │   ├── layout/
│   │   └── participantes/
│   ├── hooks/
│   │   ├── useEventos.js
│   │   └── useTheme.js
│   ├── pages/
│   ├── services/
│   ├── styles/
│   │   └── theme.css
│   ├── utils/
│   │   └── validaciones.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── package.json
└── vite.config.js
```
