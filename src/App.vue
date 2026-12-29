<script setup lang="ts">
import { watchEffect } from "vue";
import { useRoute } from "vue-router";
import { useI18n } from "vue-i18n";
import Toast from "primevue/toast";
import { usePreferences } from "@/stores/preferences";
import { env } from "@base/Core/Config";
import { http } from "@base/Core/NetworkStructure/networking/networkService";
import mark from "/mark.svg";

const prefs = usePreferences();
const route = useRoute();
const { t, locale } = useI18n();

watchEffect(() => {
  const lang = prefs.language === "ar" ? "ar" : "en";
  locale.value = lang;
  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === "ar" ? "rtl" : "ltr";
  root.classList.toggle("dark", prefs.dark);
  http.defaults.headers.common["Accept-Language"] = lang;
  const title = route.meta.titleKey ? t(String(route.meta.titleKey)) : route.meta.title;
  document.title = title ? title + " · " + env.appName : env.appName;
});
</script>

<template>
  <header class="topbar">
    <div class="shell flex items-center gap-4">
      <RouterLink to="/" class="brand flex items-center gap-2.5">
        <img :src="mark" alt="" width="34" height="34" />
        <span dir="auto">{{ env.appName }}</span>
      </RouterLink>
      <nav class="flex items-center gap-6" :aria-label="t('route')">
        <RouterLink to="/">{{ t("start") }}</RouterLink>
        <RouterLink to="/example">{{ t("example") }}</RouterLink>
        <RouterLink to="/tasks">{{ t("tasks") }}</RouterLink>
      </nav>
      <div class="ms-auto flex items-center gap-1">
        <button class="icon-btn gap-2 px-3" @click="prefs.language = locale === 'en' ? 'ar' : 'en'">
          <i class="pi pi-globe" aria-hidden="true"></i
          >{{ locale === "en" ? "العربية" : "English" }}
        </button>
        <button
          class="icon-btn"
          :aria-label="t(prefs.dark ? 'light' : 'dark')"
          @click="prefs.dark = !prefs.dark"
        >
          <i :class="['pi', prefs.dark ? 'pi-sun' : 'pi-moon']" aria-hidden="true"></i>
        </button>
      </div>
    </div>
  </header>
  <main class="shell py-10 sm:py-14"><RouterView /></main>
  <Toast position="bottom-center" class="max-w-[90vw]" />
</template>
