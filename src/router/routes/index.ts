import type { RouteRecordRaw } from "vue-router";
import { portalRoutes } from "./portalRoutes";
import { authRoutes } from "./auth";

export const routes: RouteRecordRaw[] = [
  {
    path: "/",
    name: "home",
    component: () => import("@/views/HomeView.vue"),
    meta: { titleKey: "start" },
  },
  ...authRoutes,
  ...portalRoutes,
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: () => import("@/views/NotFoundView.vue"),
    meta: { titleKey: "missing" },
  },
];
