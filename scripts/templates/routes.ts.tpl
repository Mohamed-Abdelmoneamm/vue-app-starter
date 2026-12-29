import type { RouteLocationNormalized, RouteRecordRaw } from "vue-router";

const recordProps = (route: RouteLocationNormalized) => ({ id: Number(route.params.id) });

export default [
  {
    path: "/__slug__",
    name: "__slug__",
    component: () => import("@/views/__slug__/Index__Name__.vue"),
    meta: { title: "__Title__" },
  },
  {
    path: "/__slug__/add",
    name: "__slug__-add",
    component: () => import("@/views/__slug__/Add__Name__.vue"),
    meta: { titleKey: "crud.add" },
  },
  {
    path: "/__slug__/show/:id([1-9][0-9]{0,14})",
    name: "__slug__-show",
    component: () => import("@/views/__slug__/Show__Name__.vue"),
    props: recordProps,
    meta: { titleKey: "crud.details" },
  },
  {
    path: "/__slug__/edit/:id([1-9][0-9]{0,14})",
    name: "__slug__-edit",
    component: () => import("@/views/__slug__/Edit__Name__.vue"),
    props: recordProps,
    meta: { titleKey: "crud.edit" },
  },
] satisfies RouteRecordRaw[];
