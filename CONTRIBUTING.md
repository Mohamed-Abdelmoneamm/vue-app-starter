# Contributing to Vue App Starter

## Set up your checkout

Use Git, Node.js from `.nvmrc` and npm. Run the following in the repository root.

```sh
npm ci
npm run dev
```

Keep machine-specific settings in `.env`. Only add public examples to `.env.example`. Vite exposes variables with a `VITE_` prefix to the browser.

## Open a focused pull request

1. Create a branch from the latest `main`. Use a short name such as `feat/order-history`, `fix/empty-search` or `docs/local-setup`.
2. Keep each commit focused on a single change. A title such as `fix(router): preserve the destination after sign-in` tells reviewers the scope and the result.
3. Add a regression test when fixing a bug. For UI changes, check English, Arabic, narrow screens and both themes. Honor the reduced motion preference.
4. Run `npm run check`. This runs ESLint, Vitest, Vue type checking and a production build.
5. Review `git diff --cached` before committing. Leave local credentials, generated builds and dependency folders out of the commit.
6. Open a pull request with a short explanation, a concrete verification path and any follow-up work.

For dependent changes, base each branch on its prerequisite and point its pull request at that branch. Link the prerequisite in the description. Review from the bottom of the stack. After merging a parent, confirm that the next pull request targets `main` and still shows only the intended changes.

## Test changes to the generators

Use a fresh project name and run the commands from a Git checkout of the starter.

```sh
npm run create -- starter-smoke --working-tree
cd ../starter-smoke
npm ci
npm run feature -- orders --local
npm run check
```

Start the generated app and test creating, editing and deleting a sample order. If you changed an API template, also inspect a generated REST feature. Changes to templates affect future features. Apply the same fix to an existing example when it shares the bug.
