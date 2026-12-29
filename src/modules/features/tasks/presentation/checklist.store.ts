import { defineStore } from "pinia";
import { env } from "@base/Core/Config";

export const useChecklist = defineStore("checklist", {
  state: () => ({ done: [] as (string | number)[] }),
  persist: { key: import.meta.env.BASE_URL + env.appName + ":checklist" },
});
