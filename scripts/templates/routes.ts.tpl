import type { RouteRecordRaw } from "vue-router";

export default [
  {
    path: "/__slug__",
    name: "__slug__",
    component: () => import("./views/__Name__Index.vue"),
    meta: { title: "__Title__" },
  },
] satisfies RouteRecordRaw[];
