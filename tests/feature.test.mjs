import { test, expect } from "vitest";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import process from "node:process";

test("generates CRUD views and protects existing features", () => {
  const cwd = mkdtempSync(join(tmpdir(), "starter-feature-"));
  const run = (...args) =>
    spawnSync(process.execPath, [resolve("scripts/feature.mjs"), ...args], { cwd });
  const read = (file) => readFileSync(join(cwd, "src/modules/features", file), "utf8");
  try {
    expect(run("../invalid").status).toBe(1);
    expect(run("home").status).toBe(1);
    expect(run("order-items").status).toBe(0);
    const routes = read("order-items/routes.ts");
    expect(routes).toContain('path: "/order-items"');
    for (const view of ["orderItemsIndex", "CreateOrderItem", "orderItemsEdit", "orderItemsShow"]) {
      expect(routes).toContain(view + ".vue");
      expect(read("order-items/views/" + view + ".vue")).toContain(
        "presentation/components/OrderItem",
      );
    }
    expect(read("order-items/data/api/order-item.api-service.ts")).not.toContain("localCrudClient");
    expect(run("order-items", "--local").status).toBe(1);
    expect(read("order-items/routes.ts")).toBe(routes);
    expect(run("people", "--entity", "person", "--local").status).toBe(0);
    expect(read("people/data/api/person.api-service.ts")).toContain('localCrudClient("people")');
    expect(read("people/presentation/components/PersonForm.vue")).toContain("PersonPayloadParam");
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}, 15000);
