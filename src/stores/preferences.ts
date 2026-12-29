import { env } from "@base/Core/Config";
import { defineStore } from "pinia";

export type Language = "en" | "ar";
export const usePreferences = defineStore("preferences", {
  state: () => ({ language: "en" as Language, dark: false }),
  persist: { key: import.meta.env.BASE_URL + env.appName + ":preferences" },
});
