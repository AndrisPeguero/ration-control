# RationControl

Sistema web orientado al control de raciones, usuarios y sucursales, con herramientas de consulta y visualización de información operativa.

**Angular · TypeScript · .NET 8 · C# · SQL Server · Chart.js**

## Funcionalidades

- Registro e historial de raciones.
- Paneles de indicadores y reportes con filtros.
- Gestión de usuarios y navegación diferenciada por roles.
- API para administrar raciones, usuarios y sucursales.

## Arquitectura y tecnologías

| Componente | Tecnología y responsabilidad |
| --- | --- |
| Frontend (`src/app/`) | Angular, TypeScript, RxJS, formularios, enrutamiento y gráficos Chart.js / ng2-charts. |
| API (`Back-End/RationsControl.API/`) | ASP.NET Core Web API, controladores REST, DTOs y Swagger. |
| Datos (`Back-End/RationsControl.Data/`) | Entity Framework Core, SQL Server, entidades y migraciones. |

El repositorio incluye la interfaz y la API. Algunos módulos del frontend utilizan almacenamiento local en esta versión, por lo que la presencia de la API no implica que todas las operaciones estén conectadas a ella.

## Desarrollo local

Instala las dependencias del frontend y ejecuta:

```bash
npm install
npm start
```

Angular se sirve en `http://localhost:4200/`. Para trabajar con la API, abre su solución .NET, configura una base de datos local mediante las opciones de `appsettings.example.json` y utiliza Swagger para examinar sus endpoints. No publiques credenciales ni datos reales en la configuración.

## Compilación y pruebas

```bash
npm run build
npm test
```

Se conserva la configuración de Angular CLI y Vitest incluida en el proyecto. Consulta la [documentación de Angular CLI](https://angular.dev/tools/cli) para conocer los comandos de generación de componentes y desarrollo.

Proyecto desarrollado individualmente durante una pasantía de desarrollo de software.
