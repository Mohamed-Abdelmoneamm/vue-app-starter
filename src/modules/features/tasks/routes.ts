import type { RouteRecordRaw } from "vue-router";

export default [
  {
    path: "/tasks",
    name: "tasks",
    component: () => import("./views/TasksIndex.vue"),
    meta: { titleKey: "tasks" },
  },
] satisfies RouteRecordRaw[];
