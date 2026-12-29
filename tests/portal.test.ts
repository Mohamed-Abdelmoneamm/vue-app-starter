import { beforeEach, describe, expect, it } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import { createMemoryHistory, createRouter } from "vue-router";
import { authGuard, returnPath } from "@/router/guards";
import { routes } from "@/router/routes";
import { portalPages } from "@/router/routes/features";
import { useSession, demoLogin } from "@/stores/session";
import { useProfile } from "@/stores/profile";
import { env } from "@base/Core/Config";
import { usePreferences } from "@/stores/preferences";

function makeRouter() {
  const router = createRouter({ history: createMemoryHistory(), routes });
  router.beforeEach(authGuard);
  return router;
}

describe("portal", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it("redirects signed-out visitors and preserves a protected URL", async () => {
    const router = makeRouter();
    const next = "/portal/profile?tab=edit#details";
    await router.push(next);
    expect(router.currentRoute.value.name).toBe("login");
    expect(returnPath(router, router.currentRoute.value.query.redirect)).toBe(next);
    expect(returnPath(router, "//example.com")).toBe("/portal");
    expect(returnPath(router, "/login")).toBe("/portal");
    expect(returnPath(router, "/missing")).toBe("/portal");
  });

  it("keeps the login screen out of the active session and guards the portal after logout", async () => {
    const router = makeRouter();
    const session = useSession();
    expect(session.login(demoLogin.email, "wrong")).toBe(false);
    expect(session.login(demoLogin.email, demoLogin.password)).toBe(true);
    await router.push("/login");
    expect(router.currentRoute.value.name).toBe("portal-dashboard");
    session.logout();
    await router.push("/settings");
    expect(router.currentRoute.value.name).toBe("login");
  });

  it("keeps page names unique and protects each sidebar section and alias", () => {
    const router = makeRouter();
    const names = portalPages.map((page) => page.name);
    expect(new Set(names).size).toBe(names.length);
    for (const page of portalPages) {
      expect(
        router.resolve({ name: page.name, params: page.path.includes(":id") ? { id: 1 } : {} }).meta
          .requiresAuth,
      ).toBe(true);
      if (page.meta?.icon) expect(page.meta.section).toBe(page.name);
    }
    for (const route of router.getRoutes().filter((route) => route.aliasOf)) {
      expect(router.resolve(route.path.replace(/:id\([^)]+\)/, "1")).meta.requiresAuth).toBe(true);
    }
  });

  it("keeps the starter public and mounts one protected portal", async () => {
    const router = makeRouter();
    expect(routes.filter((route) => route.meta?.portal).map((route) => route.path)).toEqual([
      "/portal",
    ]);
    for (const path of ["/admin", "/org", "/organization"]) {
      expect(router.resolve(path).name).toBe("not-found");
    }
    await router.push("/");
    expect(router.currentRoute.value.name).toBe("home");
    await router.push("/portal");
    expect(router.currentRoute.value.name).toBe("login");
    expect(router.currentRoute.value.query.redirect).toBe("/portal");
  });

  it("opens the design system from old links inside the protected portal", async () => {
    const router = makeRouter();
    const path = "/portal/design-system";
    await router.push("/design-system");
    expect(router.currentRoute.value.name).toBe("login");
    expect(router.currentRoute.value.query.redirect).toBe(path);

    useSession().login(demoLogin.email, demoLogin.password);
    await router.push("/design-system");
    expect(router.currentRoute.value.path).toBe(path);
    expect(router.currentRoute.value.meta).toMatchObject({
      portal: true,
      requiresAuth: true,
      section: "portal-design-system",
      icon: "pi pi-palette",
    });
  });

  it.each([
    ["add", "new", "add"],
    ["show", "42/details", "show/42"],
    ["edit", "42", "edit/42"],
  ])("resolves %s screens and old links inside the same portal", (action, canonical, legacy) => {
    const router = makeRouter();
    const name = "portal-employees-" + action;
    const path = "/portal/employees/" + canonical;
    expect(router.resolve({ name, params: action === "add" ? {} : { id: 42 } }).path).toBe(path);
    for (const link of [
      path,
      "/portal/example/" + canonical,
      "/portal/example/" + legacy,
      "/example/" + legacy,
    ]) {
      const target = router.resolve(link);
      expect(target.name).toBe(name);
      expect(target.meta).toMatchObject({
        requiresAuth: true,
        portal: true,
        section: "portal-employees",
      });
      expect(returnPath(router, link)).toBe(link);
    }
  });

  it("rejects invalid record identifiers", () => {
    const router = makeRouter();
    for (const id of ["0", "01", "-1", "abc", "1234567890123456"]) {
      expect(router.resolve("/portal/employees/" + id + "/details").name).toBe("not-found");
      expect(router.resolve("/portal/example/" + id).name).toBe("not-found");
    }
  });

  it("validates profile edits separately from login and resets preferences", () => {
    const profile = useProfile();
    const prefs = usePreferences();
    expect(profile.name).toBe("Mohamed Abdelmoneam");
    expect(profile.initials).toBe("MA");
    expect(profile.save("   ", "", "me@example.org")).toBe(false);
    expect(profile.save("Lina Ali", "Designer", "lina@example.org")).toBe(true);
    expect(profile.initials).toBe("LA");
    expect(useSession().signedIn).toBe(false);
    prefs.$patch({ language: "ar", dark: !env.defaultDark, collapsed: true });
    prefs.$reset();
    expect(prefs.$state).toEqual({ language: "en", dark: env.defaultDark, collapsed: false });
  });
});
