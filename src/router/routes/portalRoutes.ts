import type { RouteRecordRaw } from "vue-router";
import { portalPages } from "./features";

export const portalRoutes: RouteRecordRaw[] = [
  {
    path: "/portal",
    component: () => import("@/modules/shared/presentation/views/PortalLayout.vue"),
    meta: { portal: true, requiresAuth: true },
    children: portalPages,
  },
];
