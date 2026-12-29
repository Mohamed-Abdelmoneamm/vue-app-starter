import type { RouteRecordRaw } from "vue-router";
import { exampleRoutes } from "./example";
// Feature imports

export const portalPages: RouteRecordRaw[] = [
  { path: "", redirect: { name: "portal-example" } },
  ...exampleRoutes,
  // Feature routes
];
