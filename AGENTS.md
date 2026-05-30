# Repository Guidelines

## Project Structure

This is a pnpm workspace with two apps under `apps/*`:

- `apps/api`: NestJS API application. Source lives in `src`, e2e tests in `test`, build output in `dist`.
- `apps/web`: React + Vite frontend. Source lives in `src`, static assets in `public`, build output in `dist`.

The root `package.json` exposes convenience scripts that delegate to the app packages with `corepack pnpm --filter ...`.

## Common Commands

Run commands from the repository root unless there is a specific reason to work inside an app directory.

- Install dependencies: `corepack pnpm install`
- API dev server: `corepack pnpm api:dev`
- API build: `corepack pnpm api:build`
- API unit tests: `corepack pnpm api:test`
- API e2e tests: `corepack pnpm api:test:e2e`
- API lint/format: `corepack pnpm api:lint` and `corepack pnpm api:format`
- Web dev server: `corepack pnpm web:dev`
- Web build: `corepack pnpm web:build`
- Web lint: `corepack pnpm web:lint`
- Web preview: `corepack pnpm web:preview`

## Coding Notes

- Preserve the existing TypeScript style in each app. The API currently uses semicolons and NestJS decorators; the web app follows the Vite React template style with no semicolons.
- Keep generated folders such as `node_modules`, `dist`, and coverage outputs out of source edits.
- For API changes, prefer NestJS modules, controllers, services, and providers that match the existing framework conventions.
- For frontend changes, keep the first screen as the actual app experience and align with the existing Vite/React file layout.

## Frontend Guidelines

- Use Atomic Design as the component organization model. Prefer clear layers such as atoms, molecules, organisms, templates, and pages when adding reusable UI.
- Use Tailwind CSS for styling new frontend UI. Prefer utility classes and shared design tokens/configuration over ad hoc CSS when Tailwind is available.
- Every frontend component must have a test that covers its essential usage: rendering, required props, important user interactions, and visible states that define the component's behavior.
- Keep component tests close to the component or in the existing test structure if one is introduced later.

## Backend Guidelines

- Follow REST principles for API design.
- Use resource-oriented routes with nouns instead of action verbs.
- Use HTTP methods according to their semantics: `GET` for reads, `POST` for creation, `PUT`/`PATCH` for updates, and `DELETE` for removal.
- Return appropriate HTTP status codes and consistent response shapes.
- Keep controllers focused on transport concerns; place business logic in services/providers.
- Validate incoming request data with DTOs and NestJS validation patterns before it reaches business logic.
- Design endpoints to be stateless, cache-aware where appropriate, and explicit about pagination/filtering/sorting for collection resources.

## Git Guidelines

- Use Conventional Commits for both frontend and backend changes.
- Prefer commit messages in the form `type(scope): description`, for example `feat(web): add button atom` or `fix(api): validate user payload`.
- Use common types such as `feat`, `fix`, `docs`, `test`, `refactor`, `chore`, `build`, and `ci`.

## Current Baseline

- `apps/api/src/main.ts` starts the Nest app on `process.env.PORT ?? 3000`.
- `apps/api` currently has the default root `GET /` controller returning `Hello World!`.
- `apps/web/src/App.tsx` is still the starter Vite/React UI with local counter state and template assets.
- The repository is currently untracked in git, so be careful not to treat existing files as disposable generated output.
