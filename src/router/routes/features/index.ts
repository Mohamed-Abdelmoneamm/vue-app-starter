import type { RouteRecordRaw } from "vue-router";
import { dashboardRoutes } from "./dashboard";
import { exampleRoutes } from "./example";
import { profileRoutes } from "./profile";
import { settingsRoutes } from "./settings";
// Feature imports

export const portalPages: RouteRecordRaw[] = [
  ...dashboardRoutes,
  ...exampleRoutes,
  // Feature routes
  ...profileRoutes,
  ...settingsRoutes,
  {
    path: "start",
    alias: "/start",
    name: "portal-start",
    redirect: { name: "home" },
    meta: { section: "portal-start", titleKey: "start", icon: "pi pi-book", account: true },
  },
];
