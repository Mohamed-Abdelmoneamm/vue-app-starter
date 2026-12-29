import type { RouteRecordRaw } from "vue-router";

export const profileRoutes: RouteRecordRaw[] = [
  {
    path: "profile",
    alias: "/profile",
    name: "portal-profile",
    component: () => import("@/views/profile/IndexProfile.vue"),
    meta: {
      section: "portal-profile",
      titleKey: "portal.profile",
      icon: "pi pi-user",
      account: true,
    },
  },
];
