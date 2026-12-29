import { homedir } from "node:os";
import { relative } from "node:path";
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

// Only local development needs a shell path. Keep machine paths out of builds.
const folder = relative(homedir(), fileURLToPath(new URL(".", import.meta.url)));
const localDir = /^(?!\.\.\/)[\p{L}\p{N}._/-]+$/u.test(folder) ? "~/" + folder : "";

export default defineConfig(({ command, isPreview }) => ({
  plugins: [vue(), tailwindcss()],
  resolve: { alias },
  define: {
    "import.meta.env.STARTER_DIR": JSON.stringify(
      command === "serve" && !isPreview ? localDir : "",
    ),
  },
}));
