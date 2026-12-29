import type { RouteRecordRaw } from "vue-router";

export const settingsRoutes: RouteRecordRaw[] = [
  {
    path: "settings",
    alias: "/settings",
    name: "portal-settings",
    component: () => import("@/views/settings/IndexSettings.vue"),
    meta: {
      section: "portal-settings",
      titleKey: "portal.settings",
      icon: "pi pi-cog",
      account: true,
    },
  },
];
