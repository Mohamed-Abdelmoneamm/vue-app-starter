import type { RouteLocationNormalized, RouteRecordRaw } from "vue-router";

const recordProps = (route: RouteLocationNormalized) => ({ id: Number(route.params.id) });

export default [
  {
    path: "/example",
    name: "example",
    component: () => import("./views/exampleIndex.vue"),
    meta: { title: "Example" },
  },
  {
    path: "/example/add",
    name: "example-add",
    component: () => import("./views/CreateExample.vue"),
    meta: { titleKey: "crud.add" },
  },
  {
    path: "/example/show/:id([1-9][0-9]{0,14})",
    name: "example-show",
    component: () => import("./views/exampleShow.vue"),
    props: recordProps,
    meta: { titleKey: "crud.details" },
  },
  {
    path: "/example/edit/:id([1-9][0-9]{0,14})",
    name: "example-edit",
    component: () => import("./views/exampleEdit.vue"),
    props: recordProps,
    meta: { titleKey: "crud.edit" },
  },
] satisfies RouteRecordRaw[];
