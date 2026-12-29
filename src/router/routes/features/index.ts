import type { RouteRecordRaw } from "vue-router";
import { dashboardRoutes } from "./dashboard";
import { exampleRoutes } from "./example";
import { profileRoutes } from "./profile";
import { settingsRoutes } from "./settings";
// Feature imports

export const portalPages: RouteRecordRaw[] = [
  ...dashboardRoutes,
  ...exampleRoutes,
  {
    path: "design-system",
    name: "portal-design-system",
    component: () => import("@/views/DesignSystemView.vue"),
    meta: { section: "portal-design-system", titleKey: "design.title", icon: "pi pi-palette" },
  },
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
