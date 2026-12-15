# Personal website · Paulo Adryell

A portfolio and résumé built with React and TypeScript, alongside a Spring Boot API for managing content. The public pages include localized content and project data. The backend models posts, tags, media and permissions.

## Explore the code

| Area | Starting point |
| --- | --- |
| Public routes | [React router](web/src/App.tsx) — home, projects and résumé |
| Localization | [Language configuration](web/src/i18n.tsx) and [translations](web/src/locales) |
| Client requests | [Web services](web/src/services) |
| Server | [Java sources](api/src/main/java) — controllers, data access and authentication |
| Dependencies | [Gradle](api/build.gradle) and [npm](web/package.json) |

## Run the frontend

Use Node.js and npm from the repository root. Set the API base URL to a local server. Pages that use backend data require the API to be available.

```sh
cd web
npm ci
VITE_API_BASE_URL=http://localhost:8080 npm run dev
```

Open the Vite URL and try `/projects` and `/resume`. Run `npm run build` to type-check the client and create a production bundle. Vite includes public client configuration in the bundle. Keep secrets out of client variables.

## Run the API

Use Java 17 and a dedicated local PostgreSQL database. Spring Boot 3.2 uses Hibernate schema updates, so point it only at a database reserved for this project.

From the repository root, enter `api`. Configure a local `.env` with your own development settings before starting the application. Keep local values out of commits.

```dotenv
DB_URL=jdbc:postgresql://localhost:5432/portfolio
DB_USERNAME=portfolio_dev
DB_PASSWORD=replace_with_a_local_password
```

Create the database and role to match those values. Media uploads depend on Google Cloud Storage. Use a separate development bucket and your own local Google Cloud configuration. Check the bucket and public URL settings in [Spring configuration](api/src/main/resources/application.properties) before enabling uploads.

```sh
bash gradlew bootRun
```

Use `bash gradlew test` with a disposable database and isolated development services. Review API access rules before exposing any endpoints outside your machine.
