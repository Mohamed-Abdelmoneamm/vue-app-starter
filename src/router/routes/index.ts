import type { RouteRecordRaw } from "vue-router";

const features = import.meta.glob<RouteRecordRaw[]>("/src/modules/features/**/routes.ts", {
  eager: true,
  import: "default",
});

export const routes: RouteRecordRaw[] = [
  {
    path: "/",
    name: "home",
    component: () => import("@/views/HomeView.vue"),
    meta: { titleKey: "start" },
  },
  ...Object.values(features).flat(),
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: () => import("@/views/NotFoundView.vue"),
    meta: { titleKey: "missing" },
  },
];
