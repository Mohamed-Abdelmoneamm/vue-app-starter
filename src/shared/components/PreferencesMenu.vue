<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { usePreferences } from "@/stores/preferences";
const prefs = usePreferences();
const { locale, t } = useI18n();
</script>

<template>
  <div class="flex items-center gap-1">
    <button class="icon-btn gap-2 px-2" @click="prefs.language = locale === 'en' ? 'ar' : 'en'">
      <i class="pi pi-globe" aria-hidden="true"></i> {{ locale === "en" ? "العربية" : "English" }}
    </button>
    <button
      class="icon-btn"
      :aria-label="t(prefs.dark ? 'light' : 'dark')"
      @click="prefs.dark = !prefs.dark"
    >
      <i class="pi theme-icon" :class="prefs.dark ? 'pi-sun' : 'pi-moon'" aria-hidden="true"></i>
    </button>
  </div>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .theme-icon {
    animation: rotate-theme 12s linear infinite;
    animation-play-state: var(--motion, running);
  }
}
@keyframes rotate-theme {
  to {
    transform: rotate(1turn);
  }
}
</style>
