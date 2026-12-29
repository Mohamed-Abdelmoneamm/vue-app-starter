import type { RouteLocationNormalized, RouteRecordRaw } from "vue-router";

const recordProps = (route: RouteLocationNormalized) => ({ id: Number(route.params.id) });

export default [
  {
    path: "/__slug__",
    name: "__slug__",
    component: () => import("./views/__view__Index.vue"),
    meta: { title: "__Title__" },
  },
  {
    path: "/__slug__/add",
    name: "__slug__-add",
    component: () => import("./views/Create__Name__.vue"),
    meta: { titleKey: "crud.add" },
  },
  {
    path: "/__slug__/show/:id([1-9][0-9]{0,14})",
    name: "__slug__-show",
    component: () => import("./views/__view__Show.vue"),
    props: recordProps,
    meta: { titleKey: "crud.details" },
  },
  {
    path: "/__slug__/edit/:id([1-9][0-9]{0,14})",
    name: "__slug__-edit",
    component: () => import("./views/__view__Edit.vue"),
    props: recordProps,
    meta: { titleKey: "crud.edit" },
  },
] satisfies RouteRecordRaw[];
