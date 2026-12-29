import type { RouteRecordRaw } from "vue-router";
import { dashboardRoutes } from "./dashboard";
import { exampleRoutes } from "./example";
// Feature imports

export const portalPages: RouteRecordRaw[] = [
  ...dashboardRoutes,
  ...exampleRoutes,
  // Feature routes
  {
    path: "start",
    alias: "/start",
    name: "portal-start",
    redirect: { name: "home" },
    meta: { section: "portal-start", titleKey: "start", icon: "pi pi-book", account: true },
  },
];
