# OpenBot handoff — Adryell personal page

## Repository snapshot

- Repository root: this directory; frontend in `web/`, backend in `api/`.
- Git branch observed: `main`, tracking `origin/main`. Before this handoff was added, the worktree was clean.
- No `AGENTS.md` or `CLAUDE.md` was found in the repository, its frontend/backend subdirectories, or the checked parent directories through `/Users`.
- There is no root README. `web/README.md` is the project README for the frontend.

## Stack and architecture observed

### Frontend (`web/`)

- React 18, TypeScript, Vite 5, React Router, i18next/react-i18next, Axios, and `vite-plugin-pwa`.
- Vite is configured with the React and PWA plugins, `base: '/'`, `VITE_` environment prefix, and output directory `dist/`.
- `src/main.tsx` initializes the app and service worker. `src/App.tsx` composes theme/auth providers, shared header/footer, routes, and lazy-loaded Projects and Resume pages.
- Main areas: `src/pages/` (Home, Projects, Resume), `src/components/` (shared UI and SEO), `src/services/` (API/auth/theme and project/resume data), `src/locales/` (English, Portuguese, Spanish), and `public/` (static assets/PWA files).
- API requests use `VITE_API_BASE_URL`; the Axios service adds a bearer token from session storage when present.
- README describes Home and Projects routes with HashRouter, while current `src/App.tsx` uses `BrowserRouter` and also defines `/resume`. Follow the code as current behavior and update the README when intentionally reconciling this difference.
- The repository has both `package-lock.json` and `yarn.lock`; use one package manager consistently and avoid regenerating the other lockfile unintentionally.

### Backend (`api/`)

- Java 17, Gradle 8.6 wrapper, Spring Boot 3.2.3, Spring Data JPA, Validation, Security, Web, PostgreSQL runtime driver, and Google Cloud Storage integration.
- Standard Gradle layout under `src/main/java/dev/adryell/personalpage/`: configuration, controllers, DTOs, models, projections, repositories, services, utilities, and startup data initialization. Resources are under `src/main/resources/`; a test source exists under `src/test/`.
- Controllers cover users/authentication, projects, posts, tags, and media. The frontend API base URL is configurable through its Vite environment.
- Application startup reads database settings from dotenv and applies them as JVM properties. Do not inspect, publish, paste, or copy environment values while working.

## Commands available from manifests and project files

Run from `web/`:

```sh
npm install                 # or npm ci when honoring package-lock.json exactly
npm run dev                 # Vite development server
npm run build               # TypeScript check followed by Vite production build
npm run lint                # ESLint, zero warnings allowed
npm run preview             # preview the built frontend
```

Run from `api/` (Gradle wrapper and Spring Boot plugin are present):

```sh
./gradlew bootRun           # run the Spring Boot API
./gradlew build             # compile/package; Gradle build also includes verification tasks
./gradlew test              # run JUnit Platform tests
```

The frontend scripts are explicitly declared in `web/package.json`. Backend commands above are Gradle/Spring Boot standard tasks inferred from `build.gradle` and the wrapper; no custom backend lint task was observed. These commands were documented only and were not executed during onboarding.

## Secrets and configuration

- Do not open or copy `web/.env`, `api/.env`, or `api/src/main/resources/application.properties`; their contents were deliberately not inspected.
- Git reports those three paths as tracked. The checked `.gitignore` files contain no rules for `.env` or application properties. Treat this as an existing secret-management risk: never include their contents in logs, diffs, handoffs, prompts, or commits. Any removal/rotation or history cleanup requires a separate, deliberate change.
- Frontend environment variables exposed to Vite should use only non-secret `VITE_` values because they are bundled for browser use. Keep credentials server-side and use the existing backend configuration approach.
- Before staging work, inspect `git status` and the staged diff; stage only intended files and check for accidental config, credential, build-output, or dependency changes.

## Working and validation procedure

1. Read this handoff plus the relevant README/manifests and inspect `git status` before editing; preserve pre-existing work and narrow changes to the requested area.
2. Avoid secrets and configuration contents listed above. Do not assume environment variables or production services are available.
3. For a frontend change, use the existing React/TypeScript/Vite structure and CSS modules under the relevant page/component. For API work, follow the existing controller/DTO/service/repository/model organization.
4. Validate only the changed layer with the commands above when requested or appropriate, and report exactly what ran and its result. Do not claim runtime/database/cloud behavior was checked unless it was exercised.
5. Review the final diff and `git status`; summarize changed files, validation, and anything that could not be checked.

## Onboarding limits

This was a read-only inspection followed by creation of this handoff document. No code files were changed, and no tests, build, or lint commands were run. Secret file contents and the deployment runtime/configuration were not inspected. The README mentions Render and `web/render.yaml` exists, but deployment behavior was not verified.
