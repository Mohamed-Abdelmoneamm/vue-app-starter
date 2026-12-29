import { createPortalRoutes } from "../portal";

export const __routeName__Routes = createPortalRoutes({
  path: "__slug__",
  icon: "pi pi-box",
  title: "__Title__",
  index: () => import("@/views/__slug__/Index__Name__.vue"),
  add: () => import("@/views/__slug__/Add__Name__.vue"),
  edit: () => import("@/views/__slug__/Edit__Name__.vue"),
  show: () => import("@/views/__slug__/Show__Name__.vue"),
});
