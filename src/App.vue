<script setup lang="ts">
import { watchEffect } from "vue";
import { useRoute } from "vue-router";
import { useI18n } from "vue-i18n";
import Toast from "primevue/toast";
import { usePreferences } from "@/stores/preferences";
import { env } from "@base/Core/Config";
import { http } from "@base/Core/NetworkStructure/networking/networkService";

import StarterLayout from "@shared/components/StarterLayout.vue";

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
  <RouterView v-if="route.name === 'home'" />
  <StarterLayout v-else><RouterView /></StarterLayout>
  <Toast position="bottom-center" class="max-w-[90vw]" />
</template>
