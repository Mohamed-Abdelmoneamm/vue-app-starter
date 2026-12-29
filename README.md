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

## Try the example

Open `/example` or choose **View example**. The feature uses the same layers and routes as the generator. Six sample records let you try search, status filtering, pagination, validation, details, editing and confirmed deletion. Its Axios adapter stores changes in this browser, independently of your API settings. Use sample values here. The four route views live in `src/views/example/`.

| Page             | URL               | View               | Component            |
| ---------------- | ----------------- | ------------------ | -------------------- |
| Index and delete | `/example`        | `IndexExample.vue` | `ExampleList.vue`    |
| Add              | `/example/add`    | `AddExample.vue`   | `ExampleAdd.vue`     |
| Details          | `/example/show/1` | `ShowExample.vue`  | `ExampleDetails.vue` |
| Edit             | `/example/edit/1` | `EditExample.vue`  | `ExampleEdit.vue`    |

## Generate a CRUD feature

Run one of these commands in the new app after `npm ci`.

```sh
# Connect to your REST API
npm run feature -- products

# Work with sample records in the browser
npm run feature -- orders --local

# Specify an irregular singular name for files and classes
npm run feature -- people --entity person
```

Open `/products`, `/orders` or `/people` respectively. The generator keeps the route and folder name, removes a simple trailing plural s for class names and accepts `--entity` for exceptions. Existing directories are protected. The router collects `routes.ts` automatically. Add a navigation link wherever you need it.

In `src/modules/features/products/` you get the following files.

- `core/` contains the status enum, typed record model, ID, list filters and payload parameters.
- `data/api/` defines paths and the Axios service. `data/repo/` handles mapping responses.
- `presentation/controller/` manages request state. `presentation/components/` contains the list, details, add and edit components plus a shared form.
- `routes.ts` loads the page views from `src/views/products/`.

The generator places `IndexProduct.vue`, `AddProduct.vue`, `EditProduct.vue` and `ShowProduct.vue` in that separate folder. The views import their components from `@features/products/presentation/components/`. The command stops if either destination exists.

### Connect a backend

The REST version loads the list when the page opens. Configure `VITE_API_BASE_URL` in `.env.local` if your base differs from `/api`. Restart Vite after changes. Every `VITE_*` setting is public. To switch a local feature to REST, remove the local client import and constructor in its API service and the sample data notice in its list.

| Action | Default request          | Contract                                                                                                                    |
| ------ | ------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| List   | `GET /api/products`      | Sends search, optional status, page and per_page. Accepts an array or a data array with optional meta.total for pagination. |
| Show   | `GET /api/products/1`    | Returns a record or a data object containing the record.                                                                    |
| Add    | `POST /api/products`     | Sends name, email and status.                                                                                               |
| Edit   | `PUT /api/products/1`    | Sends the same fields as add.                                                                                               |
| Delete | `DELETE /api/products/1` | Requires confirmation in the list.                                                                                          |

Records use a positive numeric ID, a name, an email and a status of `active` or `inactive`. Change these fields together in the model, parameters, form, list and details. Adjust paths in the endpoints file and override HTTP methods in the service as needed. Writes require a successful HTTP response and support empty response bodies. Run `npm run check` after edits. For changes to future features, edit `scripts/templates/`.

## Where things live

| Location                        | Purpose                                                                                          |
| ------------------------------- | ------------------------------------------------------------------------------------------------ |
| `src/main.ts`                   | Pinia persistence, PrimeVue Aura, PrimeIcons, toast service, Vue I18n and Vue Router             |
| `src/base/`                     | Core models, parameters, environment settings, Axios, API services, repositories and controllers |
| `src/modules/features/example/` | CRUD example with a local Axios adapter                                                          |
| `src/views/example/`            | Index, add, edit and show views for the example feature                                          |
| `src/router/`                   | History routing, lazy views, NProgress, scroll restoration and the 404 page                      |
| `src/locales/`, `src/stores/`   | English, Arabic, RTL and saved language and theme preferences                                    |
| `src/styles/`                   | Tailwind CSS layers, Sass tokens and global theme styles                                         |
| `tsconfig.app.json`             | Shared alias definitions for TypeScript, Vite, Vitest and Sass                                   |

Use `@/` for `src/`, `@base/` for `src/base/`, `@features/` for `src/modules/features/`, `@shared/` for `src/shared/` and `@styles/` for `src/styles/`. For Sass, use `@use "@styles/tokens" as *;`. Keep the Tailwind import in `tailwind.css` and use `<style scoped lang="scss">` in Vue components.

## Replace the demo

Replace `src/views/HomeView.vue` and the header links in `src/App.vue`. Remove `src/modules/features/example/` and `src/views/example/` together when you no longer need the CRUD demo. The generator uses its own templates. Replace `public/mark.svg` and remove `src/assets/stack.svg` after replacing the home page. Update the PrimeVue preset in `src/main.ts` and color variables in `src/styles/main.scss`.

## Quality checks and deployment

- `npm run lint` checks Vue and TypeScript with ESLint. `npm run format` rewrites files with Prettier.
- `npm test` runs Vitest. `npm run typecheck` checks all application and test TypeScript files.
- `npm run check` runs lint, tests, type checking and a production build.
- `npm run preview` serves the built `dist/` folder locally.

For production, serve `dist/` and configure the host to fall back to `index.html` for client routes. Serve static files and API requests before the fallback.
