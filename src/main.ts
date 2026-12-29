import "@fontsource-variable/inter";
import "primeicons/primeicons.css";
import "nprogress/nprogress.css";
import "@styles/tailwind.css";
import "@styles/main.scss";

import { createApp } from "vue";
import { createPinia } from "pinia";
import persistedState from "pinia-plugin-persistedstate";
import PrimeVue from "primevue/config";
import ToastService from "primevue/toastservice";
import { preset } from "@styles/primeTheme";

import { i18n } from "@/locales/i18n";
import router from "@/router";
import App from "@/App.vue";

createApp(App)
  .use(createPinia().use(persistedState))
  .use(i18n)
  .use(PrimeVue, {
    theme: {
      preset,
      options: {
        darkModeSelector: ".dark",
        cssLayer: { name: "primevue", order: "theme, base, primevue, components, utilities" },
      },
    },
  })
  .use(ToastService)
  .use(router)
  .mount("#app");
