import { defineStore } from "pinia";
import { env, author } from "@base/Core/Config";

export const useProfile = defineStore("profile", {
  state: () => ({ name: author, title: "Developer", email: "mohamed@example.com" }),
  getters: {
    initials: (state) =>
      state.name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word[0])
        .join("")
        .toUpperCase(),
  },
  actions: {
    save(name: string, title: string, email: string) {
      name = name.trim();
      title = title.trim();
      email = email.trim();
      if (
        !name ||
        name.length > 80 ||
        title.length > 80 ||
        email.length > 254 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      )
        return false;
      this.$patch({ name, title, email });
      return true;
    },
  },
  persist: { key: import.meta.env.BASE_URL + env.appName + ":demo-profile" },
});
