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
import { definePreset } from "@primeuix/themes";
import Aura from "@primeuix/themes/aura";

import { i18n } from "@/locales/i18n";
import router from "@/router";
import App from "@/App.vue";

const preset = definePreset(Aura, {
  semantic: {
    primary: {
      50: "{blue.50}",
      100: "{blue.100}",
      200: "{blue.200}",
      300: "{blue.300}",
      400: "{blue.400}",
      500: "#275ce9",
      600: "#204bcc",
      700: "#193daf",
      800: "{blue.800}",
      900: "{blue.900}",
      950: "{blue.950}",
    },
  },
});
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
