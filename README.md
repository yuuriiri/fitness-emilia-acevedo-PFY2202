# FitTrack - Seguimiento de entrenamientos

Aplicación en React para consultar entrenamientos y ver su detalle.
Proyecto de la Semana 8 de Desarrollo Frontend II (PFY2202): pruebas unitarias, linting y pruebas E2E.

## Tecnologías

- React + Vite + React Router
- API REST mock con json-server (lista de entrenamientos: título, duración, categoría)
- API GraphQL mock con GraphQL Yoga (detalle: ejercicios, repeticiones, calorías)
- Pruebas unitarias: Jest + React Testing Library + MSW
- Linting: ESLint
- Pruebas E2E: Cypress

## Instalación

    npm install

## Ejecutar la aplicación

Se necesitan tres terminales:

    npm run api        # API REST en http://localhost:3001
    npm run graphql    # API GraphQL en http://localhost:4000/graphql
    npm run dev        # Aplicación en http://localhost:5173

## Pruebas unitarias

    npm test                 # ejecuta las pruebas
    npm run test:coverage    # ejecuta las pruebas y muestra la cobertura

MSW intercepta todas las llamadas al backend (REST y GraphQL), por lo que
las pruebas unitarias no necesitan los servidores levantados.

### Cobertura obtenida

| Stmts | Branch | Funcs | Lines |
|-------|--------|-------|-------|
| 100%  | 84.37% | 100%  | 100%  |

## Linting

    npm run lint

## Pruebas E2E (Cypress)

Con los tres servidores levantados:

    npm run cypress:run     # modo automático
    npm run cypress:open    # modo interactivo

Se incluyen 7 pruebas: lista de entrenamientos, filtro por categoría, detalle
(REST + GraphQL), volver a la lista, entrenamiento inexistente, falla de la API
y ruta inexistente.

## Estructura

    src/
      components/    WorkoutCard, WorkoutList, WorkoutDetail (+ pruebas)
      pages/         HomePage, WorkoutPage
      services/      llamadas a REST y GraphQL (+ pruebas)
      mocks/         handlers y servidor de MSW
    mock-server/     servidor GraphQL mock
    cypress/e2e/     pruebas end-to-end
    db.json          datos de la API REST mock

Autora: Emilia Acevedo