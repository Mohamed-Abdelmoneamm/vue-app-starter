import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import process from "node:process";
import { expect, test } from "vitest";

test.each([
  ["my-app", "my-app", "My App"],
  ["portal-", "portal-", "Portal"],
  ["portal-elbarron", "portal-elbarron", "Portal Elbarron"],
  ["2026 My_App", "2026-My_App", "2026 My App"],
  ["متجر", "متجر", "متجر"],
])("creates %s with a fresh public environment and no local overrides", (input, folder, title) => {
  const root = mkdtempSync(join(tmpdir(), "vue-create-"));
  const cwd = join(root, "starter");
  const target = join(root, folder);
  try {
    mkdirSync(join(cwd, "src/base/Core/Config"), { recursive: true });
    execFileSync("git", ["init", "-q"], { cwd });
    for (const file of ["package.json", "package-lock.json"]) writeFileSync(join(cwd, file), "{}");
    for (const file of [".env.example", "index.html", "src/base/Core/Config/index.ts"]) {
      writeFileSync(join(cwd, file), readFileSync(resolve(file)));
    }
    writeFileSync(join(cwd, ".env"), "VITE_API_BASE_URL=/private");
    writeFileSync(join(cwd, ".env.local"), "VITE_APP_NAME=Local");
    execFileSync(process.execPath, [resolve("scripts/create.mjs"), input, "--working-tree"], {
      cwd,
    });
    const read = (file) => readFileSync(join(target, file), "utf8");
    expect(read(".env")).toBe(read(".env.example"));
    const packageName = JSON.parse(read("package.json")).name;
    expect(packageName).toMatch(/^[a-z0-9][a-z0-9._-]*$/);
    expect(JSON.parse(read("package-lock.json")).name).toBe(packageName);
    expect(read(".env")).toContain("VITE_APP_NAME=" + title);
    expect(read(".env")).toContain("VITE_DEFAULT_THEME=dark");
    expect(read(".env")).toContain("VITE_API_BASE_URL=/api");
    expect(read("index.html")).toContain("<title>" + title + "</title>");
    expect(existsSync(join(target, ".env.local"))).toBe(false);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
