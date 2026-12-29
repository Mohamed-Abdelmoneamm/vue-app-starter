import { defineStore } from "pinia";
import { env } from "@base/Core/Config";

// Public sample credentials. Replace this demo with the target application's session API.
export const demoLogin = { email: "demo@example.com", password: "demo1234" };

export const useSession = defineStore("session", {
  state: () => ({ signedIn: false }),
  actions: {
    login(email: string, password: string) {
      const valid =
        email.trim().toLowerCase() === demoLogin.email && password === demoLogin.password;
      this.signedIn = valid;
      return valid;
    },
    logout() {
      this.$reset();
    },
  },
  persist: typeof sessionStorage !== "undefined" && {
    key: import.meta.env.BASE_URL + env.appName + ":demo-session",
    storage: sessionStorage,
    pick: ["signedIn"],
  },
});
