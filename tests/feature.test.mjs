import { test, expect } from "vitest";
import { spawnSync } from "node:child_process";
import {
  writeFileSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import process from "node:process";

test("generates CRUD views and protects existing features", () => {
  const cwd = mkdtempSync(join(tmpdir(), "starter-feature-"));
  const run = (...args) =>
    spawnSync(process.execPath, [resolve("scripts/feature.mjs"), ...args], { cwd });
  const read = (file) => readFileSync(join(cwd, "src/modules/features", file), "utf8");
  const routerDir = join(cwd, "src/router/routes/features");
  const readRoute = (name) => readFileSync(join(routerDir, name), "utf8");
  try {
    mkdirSync(routerDir, { recursive: true });
    writeFileSync(
      join(routerDir, "index.ts"),
      "// Feature imports\nexport const pages = [\n  // Feature routes\n];\n",
    );
    expect(run("../invalid").status).toBe(1);
    expect(run("home").status).toBe(1);
    expect(run("design-system").status).toBe(1);
    expect(run("index").status).toBe(1);
    expect(run("order-items").status).toBe(0);
    const routes = readRoute("order-items.ts");
    expect(routes).toContain('path: "order-items"');
    expect(routes).toContain("export const orderItemsRoutes = createPortalRoutes(");
    expect(read("order-items/presentation/components/OrderItemList.vue")).toContain(
      "portal-order-items-show",
    );
    expect(readRoute("index.ts")).toContain('import { orderItemsRoutes } from "./order-items"');
    expect(readRoute("index.ts")).toContain("...orderItemsRoutes,");
    expect(existsSync(join(cwd, "src/modules/features/order-items/routes.ts"))).toBe(false);
    copyFileSync(join(routerDir, "index.ts"), join(routerDir, "taken.ts"));
    expect(run("taken").status).toBe(1);
    expect(existsSync(join(cwd, "src/views/taken"))).toBe(false);
    expect(existsSync(join(cwd, "src/modules/features/order-items/views"))).toBe(false);
    for (const [action, component] of Object.entries({
      Index: "List",
      Add: "Add",
      Edit: "Edit",
      Show: "Details",
    })) {
      const view = "views/order-items/" + action + "OrderItem.vue";
      expect(routes).toContain("@/" + view);
      expect(readFileSync(join(cwd, "src", view), "utf8")).toContain(
        "@features/order-items/presentation/components/OrderItem" + component + ".vue",
      );
    }
    mkdirSync(join(cwd, "src/views/invoices"));
    expect(run("invoices").status).toBe(1);
    expect(existsSync(join(cwd, "src/modules/features/invoices"))).toBe(false);
    mkdirSync(join(cwd, "src/modules/features/customers"));
    expect(run("customers").status).toBe(1);
    expect(existsSync(join(cwd, "src/views/customers"))).toBe(false);
    expect(read("order-items/data/api/order-item.api-service.ts")).not.toContain("localCrudClient");
    expect(run("order-items", "--local").status).toBe(1);
    expect(readRoute("order-items.ts")).toBe(routes);
    expect(run("people", "--entity", "person", "--local").status).toBe(0);
    expect(readRoute("people.ts")).toContain("@/views/people/IndexPerson.vue");
    expect(read("people/data/api/person.api-service.ts")).toContain('localCrudClient("people")');
    expect(read("people/presentation/components/PersonForm.vue")).toContain("PersonPayloadParam");
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}, 15000);
