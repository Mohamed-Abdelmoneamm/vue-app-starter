import { createPortalRoutes } from "../portal";

export const exampleRoutes = createPortalRoutes({
  path: "example",
  icon: "pi pi-users",
  titleKey: "example",
  index: () => import("@/views/example/IndexExample.vue"),
  add: () => import("@/views/example/AddExample.vue"),
  edit: () => import("@/views/example/EditExample.vue"),
  show: () => import("@/views/example/ShowExample.vue"),
});
