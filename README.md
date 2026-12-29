# Vue App Starter

[![Latest release](https://img.shields.io/github/v/release/Mohamed-Abdelmoneamm/vue-app-starter?color=27835c&label=release)](https://github.com/Mohamed-Abdelmoneamm/vue-app-starter/releases/latest)
[![Node.js](https://img.shields.io/badge/Node.js-22.13%2B-34516b)](.nvmrc)

Build a bilingual Vue 3 app with a working portal and a command-line generator for CRUD screens. Try the dashboard, edit employees and switch between English and Arabic without setting up a backend.

Built by [**Mohamed Abdelmoneam**](https://github.com/Mohamed-Abdelmoneamm) · [دليل البدء بالعربية](docs/README.ar.md) · [Contributing](CONTRIBUTING.md)

![Quick start showing the commands to create my-app](docs/images/quick-start.png)

[Run locally](#run-locally) · [Create a project](#create-a-project) · [Environment](#environment) · [CRUD generator](#generate-a-crud-feature) · [Design system](#design-system) · [Deployment](#before-deployment)

## Run locally

Install Git, Node.js 22.13 or newer in the 22.x series, and npm. If you use nvm, run `nvm use` after entering the project folder.

The commands below start from the [v0.1.0 release](https://github.com/Mohamed-Abdelmoneamm/vue-app-starter/releases/tag/v0.1.0). See the [changelog](CHANGELOG.md) for what ships in this version.

```sh
git clone --branch v0.1.0 https://github.com/Mohamed-Abdelmoneamm/vue-app-starter.git
cd vue-app-starter
npm ci
npm run dev
```

`npm ci` installs the versions in `package-lock.json` into `node_modules/`. Open the URL printed by Vite. Select **Portal** and sign in with the prefilled demo account.

Cloning a tag checks out a fixed commit. Run `git switch -c my-changes` before committing edits to the starter. If you downloaded the source ZIP instead, extract it and run `git init` in the extracted folder before using `npm run create -- my-app --working-tree`.

**Just exploring?** Download the prebuilt demo ZIP from the release, extract it and run `npx serve -s dist` from the folder containing `dist/`. The demo needs an HTTP server for routing. Use the Git checkout for the generators.

> **Demo only** · The login uses `demo@example.com` and `demo1234`. The session lasts for the browser tab. Employee records and personal preferences stay in this browser. Use sample data only.

![Portal dashboard with employee totals, monthly additions and active rate](docs/images/dashboard.png)

| Page                 | Path                                  | What you can do                                                    |
| -------------------- | ------------------------------------- | ------------------------------------------------------------------ |
| Quick start          | `/`                                   | Build and copy project and feature commands                        |
| Demo portal          | `/portal`                             | Sign in with the prefilled demo account and explore the dashboard  |
| Design system        | `/portal/design-system`               | Preview both themes, type, colors, status labels and form controls |
| Employees            | `/portal/employees`                   | Browse recent employees, filter by status and manage records       |
| Profile and settings | `/portal/profile`, `/portal/settings` | Edit the demo profile, language, theme and sidebar                 |

The dashboard summarizes the employees saved in this browser. The monthly chart counts current records by creation date and skips older records without dates. The Recent employees tab at `/portal/employees?recent=1` shows the five newest records.

## Create a project

Enter your project name or select **Use example** to try `my-app`. The terminal previews the commands before you copy them. Spaces become hyphens in the folder name.

Run the following from the cloned `vue-app-starter` directory. Pick any available project name. The `portal-` prefix is optional.

```sh
npm run create -- my-app &&
cd ../my-app &&
npm ci &&
npm run dev
```

This creates a sibling directory with its own name, package files and fresh `.env`. Existing directories are protected. The new app starts without Git history or installed dependencies. Use `git init -b main` inside the app to start its history.

If npm reports `ENOENT` for `package.json`, check your working directory. For example, from `~/Projects` run `cd vue-app-starter` before `npm run create`.

The command above exports the checked-out commit. The quick start page adds `--working-tree`, which includes uncommitted changes and untracked files visible to Git. Review `git status` first. It skips deleted files, symlinks and local environment files.

## Environment

If you cloned this repository, copy `.env.example` to `.env` to customize it. The project generator does this automatically. Restart Vite after edits. All `VITE_*` values are public.

```dotenv
VITE_APP_NAME=Vue Starter
VITE_DEFAULT_THEME=dark
VITE_API_BASE_URL=/api
```

- Use `http://localhost:8000/api` for a separate local server or replace `https://api.example.com/v1` with your API URL. The demo employees always use browser storage.
- Set the theme to `light` or `dark`. Saved preferences take precedence. Choose **Restore defaults** in Settings to use the environment default again.
- The app name scopes browser storage. The author credit and demo identity are defined in `src/base/Core/Config/index.ts`.

## Generate a CRUD feature

Run one of these commands from the new app.

```sh
npm run feature -- orders --local
npm run feature -- products
npm run feature -- people --entity person
```

Open `/portal/orders`, `/portal/products` or `/portal/people`. The local option uses six browser-backed records. The other commands expect a REST API. Use `--entity` to override the singular name used for classes and filenames.

Each feature has models and parameters in `core/`, API services and repositories in `data/`, and controllers and Vue components in `presentation/`. Find these under `src/modules/features/<feature>/`. Thin route views live in `src/views/<feature>/`. Update `scripts/templates/` to change future features.

The generator creates `src/router/routes/features/<feature>.ts` and updates `features/index.ts`. Keep the two feature marker comments. The sidebar and page search (Ctrl or Cmd + K) use that registry. The session guard and shared layout live on the single parent in `src/router/routes/portalRoutes.ts`.

| Screen  | Sample path                  | API request relative to the base URL |
| ------- | ---------------------------- | ------------------------------------ |
| List    | `/portal/products`           | `GET products`                       |
| Add     | `/portal/products/new`       | `POST products`                      |
| Details | `/portal/products/1/details` | `GET products/1`                     |
| Edit    | `/portal/products/1`         | `PUT products/1`                     |
| Delete  | Confirm from the list        | `DELETE products/1`                  |

Records have a positive numeric ID, a name, an email and a status of `active` or `inactive`. Lists send `search`, optional `status`, `page` and `per_page`. Return an array or a `data` array with optional `meta.total`. Details accept a record or a data object containing it. Writes accept successful empty responses.

## Project structure

| Location                | Purpose                                                           |
| ----------------------- | ----------------------------------------------------------------- |
| `src/base/Core/`        | Shared configuration, HTTP utilities and browser-backed test data |
| `src/modules/features/` | Feature models, data access, controllers and components           |
| `src/router/`           | Vue Router configuration, route registry and login guard          |
| `src/stores/`           | Pinia stores for the session, profile and preferences             |
| `src/views/`            | Page entry points                                                 |
| `scripts/`              | Project generator, feature generator and templates                |
| `tests/`                | Vitest coverage for generators, routing and data behavior         |

## Design system

Edit the semantic colors, spacing and corner radii in `src/styles/_tokens.scss`. Shared typography, panels, focus states and tables are in `src/styles/main.scss`. PrimeVue uses the Aura preset customized in `src/styles/primeTheme.ts`. Keep the Tailwind import in `src/styles/tailwind.css`.

Use `@/` for `src/`, `@base/` for `src/base/`, `@features/` for `src/modules/features/`, `@shared/` for `src/shared/` and `@styles/` for `src/styles/`. Add UI text to both files in `src/locales/`. Use logical CSS properties for Arabic. Font licenses are in `src/assets/fonts/`.

## Before deployment

Replace the demo in `src/stores/session.ts` with your backend's session flow and enforce authorization on the server. Replace the sample dashboard and employees with your own feature data.

| Command             | Purpose                                                  |
| ------------------- | -------------------------------------------------------- |
| `npm run lint`      | Check source files with ESLint                           |
| `npm test`          | Run the Vitest suite once                                |
| `npm run typecheck` | Check Vue and TypeScript files                           |
| `npm run build`     | Type-check and create the production bundle in `dist/`   |
| `npm run check`     | Run lint, tests and the full build, as in GitHub Actions |
| `npm run preview`   | Serve the production bundle locally after building       |

Configure the host to serve static files and API requests first, then fall back to `index.html` for client routes.
