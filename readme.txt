PRUEBAS DE API - DEMOBLAZE (SIGNUP + LOGIN)
Framework: Cypress + TypeScript

DESCRIPCION

Pruebas automatizadas de los servicios REST de Demoblaze:
  - POST /signup
  - POST /login

URL base: https://api.demoblaze.com

Cubre 4 casos de prueba:
  CP-API-01  Crear un nuevo usuario en signup
  CP-API-02  Intentar crear un usuario ya existente
  CP-API-03  Login con usuario y password correcto
  CP-API-04  Login con usuario y password incorrecto

REQUISITOS PREVIOS

  - Node.js 18 o superior
  - npm 9 o superior
  - Conexion a internet

ARQUITECTURA DEL PROYECTO

Separa codigo fuente (src/) de tests (tests/):

cypress-demoblaze-api/
|
|-- src/                          (codigo de soporte)
|   |-- config/
|   |   `-- endpoints.ts          (paths relativos: /signup, /login)
|   |-- services/                 (Service Layer)
|   |   |-- AuthService.ts        (encapsula los endpoints)
|   |   `-- index.ts              (barrel export)
|   |-- types/
|   |   `-- auth.types.ts         (contratos TypeScript)
|   `-- support/
|       |-- commands.ts           (cy.captureEvidence)
|       `-- e2e.ts                (setup global)
|
|-- tests/
|   |-- e2e/
|   |   |-- signup.cy.ts          (CP-API-01, CP-API-02)
|   |   `-- login.cy.ts           (CP-API-03, CP-API-04)
|   `-- fixtures/
|       `-- credentials.json
|
|-- evidence/                     (entregable: JSONs request/response)
|-- reports/                      (HTML mochawesome, gitignored)
|
|-- cypress.config.ts
|-- tsconfig.json                 (con path aliases)
|-- package.json
|-- README.md
`-- conclusiones.txt

CONCEPTO CLAVE: baseUrl

En cypress.config.ts:
    baseUrl: "https://api.demoblaze.com"


PATH ALIASES

Definidos en tsconfig.json:

  @services/*   -> src/services/*
  @config/*     -> src/config/*
  @models/*     -> src/types/*
  @support/*    -> src/support/*

Ejemplo en un spec:
  import { AuthService } from "@services/index";
  import type { Credentials } from "@models/auth.types";

INSTALACION
 Abrir terminal en la carpeta del proyecto:
       cd cypress-demoblaze-api

Instalar dependencias:
       npm install

EJECUCION

Limpiar outputs:
       npm run clean

Correr la api
        npm run cy:run

