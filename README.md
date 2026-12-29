# Vue App Starter

A reusable Vue 3 + TypeScript project for building one feature at a time. The demo runs locally with no backend or environment file.

## Start a new app

Use Node 22.13 or later in the Node 22 series and npm. Run `nvm use` in the starter if you use nvm.

From the **starter repository**, run the following commands. Replace `my-shop` with a lowercase project name.

```sh
npm run create -- my-shop
cd ../my-shop
npm ci
npm run dev
```

The create command exports the latest local commit to a sibling folder. It updates the app and package names and leaves Git history, local settings and dependencies behind. It stops if the destination exists. Run `git init -b main` inside the new app when you want to start its own history.

To keep the starter's commit history, you can also run `git clone ./vue-app-starter my-shop` from its parent directory. A regular clone keeps the original name and points `origin` at the starter. Run `git remote remove origin` in that clone before setting your project's own remote.

## Generate your first feature

Run this in the **new app**, then open `/products` on the Vite server.

```sh
npm run feature -- products
```

Use a unique name like `products` or `order-items`. The generator creates a lazy route, view, list component, controller, repository, API service, endpoints, model and query parameters under `src/modules/features/products/`. Existing feature directories are protected. The router collects each feature's `routes.ts` automatically. Add a navigation link wherever you need it.

The generated page sends a request only when you click **Load records**. Its starter contract is `GET /api/products?search=&page=1&per_page=20` with an array of `{ id, name }` records, optionally wrapped in `{ data: [...] }`.

1. Set your API base in `.env.local` if you use a different origin or prefix. Copy `.env.example` for the available settings. Restart Vite. All `VITE_*` values are visible in the browser.
2. Edit `data/api/` to match your paths and HTTP methods. Use the inherited Axios `request` method for custom operations.
3. Map request keys in `core/params/` and validate responses in `core/models/`. Override the repository's `rows` method for a different response envelope.
4. Add interactions in `presentation/`. The base controller handles loading, empty results, errors and cancellation. Use a fresh controller for each mounted view.
5. Run `npm run check`. For project-wide generator changes, edit `scripts/templates/`.

## Where things live

| Location                      | Purpose                                                                                          |
| ----------------------------- | ------------------------------------------------------------------------------------------------ |
| `src/main.ts`                 | Pinia persistence, PrimeVue Aura, PrimeIcons, toast service, Vue I18n and Vue Router             |
| `src/base/`                   | Core models, parameters, environment settings, Axios, API services, repositories and controllers |
| `src/modules/features/tasks/` | Example checklist using `public/tasks.json` and a persisted Pinia store                          |
| `src/router/`                 | History routing, lazy views, NProgress, scroll restoration and the 404 page                      |
| `src/locales/`, `src/stores/` | English, Arabic, RTL and saved language and theme preferences                                    |
| `src/styles/`                 | Tailwind CSS layers, Sass tokens and global theme styles                                         |
| `tsconfig.app.json`           | Shared alias definitions for TypeScript, Vite, Vitest and Sass                                   |

Use `@/` for `src/`, `@base/` for `src/base/`, `@features/` for `src/modules/features/`, `@shared/` for `src/shared/` and `@styles/` for `src/styles/`. For Sass, use `@use "@styles/tokens" as *;`. Keep the Tailwind import in `tailwind.css` and use `<style scoped lang="scss">` in Vue components.

## Replace the demo

Replace `src/views/HomeView.vue` and the header links in `src/App.vue`. Remove `src/modules/features/tasks/` and `public/tasks.json` together. The router will drop the example route. Replace `public/mark.svg` and remove `src/assets/stack.svg` after replacing the home page. Update the PrimeVue preset in `src/main.ts` and color variables in `src/styles/main.scss`.

## Quality checks and deployment

- `npm run lint` checks Vue and TypeScript with ESLint. `npm run format` rewrites files with Prettier.
- `npm test` runs Vitest. `npm run typecheck` checks all application and test TypeScript files.
- `npm run check` runs lint, tests, type checking and a production build.
- `npm run preview` serves the built `dist/` folder locally.

For production, serve `dist/` and configure the host to fall back to `index.html` for client routes. Serve static files and API requests before the fallback.
