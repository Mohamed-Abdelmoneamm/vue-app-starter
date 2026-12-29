import { createPortalRoutes } from "../portal";

export const exampleRoutes = createPortalRoutes({
  path: "employees",
  legacyPath: "example",
  icon: "pi pi-users",
  titleKey: "example",
  actionTitles: {
    add: "portal.addEmployee",
    edit: "portal.editEmployee",
    show: "portal.employeeDetails",
  },
  index: () => import("@/views/example/IndexExample.vue"),
  add: () => import("@/views/example/AddExample.vue"),
  edit: () => import("@/views/example/EditExample.vue"),
  show: () => import("@/views/example/ShowExample.vue"),
});
