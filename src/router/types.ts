import "vue-router";

declare module "vue-router" {
  interface RouteMeta {
    portal?: boolean;
    requiresAuth?: boolean;
    section?: string;
    icon?: string;
    titleKey?: string;
    title?: string;
    account?: boolean;
  }
}
