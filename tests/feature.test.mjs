import { test, expect } from "vitest";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import process from "node:process";

test("generates a feature and protects existing files", () => {
  const cwd = mkdtempSync(join(tmpdir(), "starter-feature-"));
  const run = (slug) =>
    spawnSync(process.execPath, [resolve("scripts/feature.mjs"), slug], { cwd });
  try {
    expect(run("../invalid").status).toBe(1);
    expect(run("home").status).toBe(1);
    expect(run("order-items").status).toBe(0);
    const routes = readFileSync(join(cwd, "src/modules/features/order-items/routes.ts"), "utf8");
    expect(routes).toContain('path: "/order-items"');
    expect(routes).toContain("OrderItemsIndex.vue");
    expect(run("order-items").status).toBe(1);
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
});
