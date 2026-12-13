# Gestión de eventos académicos (React)

Aplicación web en React para registrar, buscar, actualizar y eliminar eventos académicos, registrar participantes e inscribirlos en eventos. Consume una API REST simulada con json-server.

## Requisitos
- Node.js 18 o superior
- Visual Studio Code (recomendado)

## Instalación y ejecución
```bash
npm install
cp .env.example .env          # en Windows: copy .env.example .env
npm run api                   # Terminal 1: backend simulado en http://localhost:3000
npm run dev                   # Terminal 2: aplicación en http://localhost:5173
```

## Pruebas
```bash
npm test
```
Incluye pruebas unitarias (validaciones), de componentes (React Testing Library), de integración de servicios y de páginas.

## Endpoints utilizados
| Método | Ruta | Uso |
|---|---|---|
| GET | /eventos?q=&tipo= | Listar y buscar eventos |
| GET | /eventos/:id | Obtener un evento |
| POST | /eventos | Registrar evento |
| PUT | /eventos/:id | Actualizar evento |
| DELETE | /eventos/:id | Eliminar evento |
| GET | /participantes | Listar participantes |
| POST | /participantes | Registrar participante |
| GET | /inscripciones?eventoId= | Consultar inscritos |
| POST | /inscripciones | Inscribir participante |

## Estructura
```
src/
  api/          Instancia axios (http.js) y servicios por recurso
  components/   Componentes reutilizables
  hooks/        Hooks personalizados
  pages/        Vistas enrutadas
  utils/        Validaciones puras
mock-api/db.json  Datos de prueba del backend simulado
```
