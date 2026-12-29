import type { RouteRecordRaw } from "vue-router";
import { portalPages } from "./features";

export const portalRoutes: RouteRecordRaw[] = [
  {
    path: "/portal",
    children: portalPages,
  },
];
