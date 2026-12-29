import type { NavigationGuard, Router } from "vue-router";
import { useSession } from "@/stores/session";

export const authGuard: NavigationGuard = (to) => {
  const { signedIn } = useSession();
  if (to.meta.requiresAuth && !signedIn) return { name: "login", query: { redirect: to.fullPath } };
  if (to.name === "login" && signedIn) return { name: "portal-dashboard" };
};

export function returnPath(router: Router, redirect: unknown) {
  if (typeof redirect === "string" && redirect.startsWith("/") && !redirect.startsWith("//")) {
    const target = router.resolve(redirect);
    if (target.meta.requiresAuth) return target.fullPath;
  }
  return "/portal";
}
