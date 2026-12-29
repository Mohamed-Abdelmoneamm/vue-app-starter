import type { RouteRecordRaw } from "vue-router";

export const dashboardRoutes: RouteRecordRaw[] = [
  {
    path: "",
    name: "portal-dashboard",
    component: () => import("@/views/dashboard/IndexDashboard.vue"),
    meta: { section: "portal-dashboard", titleKey: "portal.dashboard", icon: "pi pi-th-large" },
  },
];
