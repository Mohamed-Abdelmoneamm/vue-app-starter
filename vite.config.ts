import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";
import tsconfig from "./tsconfig.app.json" with { type: "json" };

// Vite, Sass, Vitest and the editor share the same alias list.
const alias = Object.fromEntries(
  Object.entries(tsconfig.compilerOptions.paths).map(([key, [path]]) => [
    key.replace(/\/\*$/, ""),
    fileURLToPath(new URL(path.replace(/\/\*$/, ""), import.meta.url)),
  ]),
);

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  resolve: { alias },
});
