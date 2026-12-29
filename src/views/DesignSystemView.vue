<script setup lang="ts">
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import Button from "primevue/button";
import InputText from "primevue/inputtext";
import ToggleSwitch from "primevue/toggleswitch";
import { usePreferences } from "@/stores/preferences";

const { t } = useI18n();
const preferences = usePreferences();
const sample = ref("");
const colors = [
  "vue-green",
  "vue-blue",
  "bg",
  "surface",
  "ink",
  "muted",
  "accent",
  "soft",
  "warning",
  "danger",
];
</script>

<template>
  <div class="design-system">
    <header class="mb-6">
      <h1 class="page-title">{{ t("design.title") }}</h1>
      <p class="mt-2 text-muted">{{ t("design.intro") }}</p>
    </header>
    <section class="panel">
      <h2 class="section-title">{{ t("design.colors") }}</h2>
      <ul class="grid grid-cols-2 gap-4">
        <li v-for="color in colors" :key="color">
          <div
            class="mb-2 h-16 rounded-lg border border-line"
            :style="{ background: 'var(--' + color + ')' }"
          ></div>
          <code dir="ltr">--{{ color }}</code>
        </li>
      </ul>
    </section>
    <div class="mt-5 grid gap-5 md:grid-cols-2">
      <section class="panel grid content-start gap-4">
        <h2 class="section-title">{{ t("design.type") }}</h2>
        <p class="page-title">{{ t("design.heading") }}</p>
        <p class="section-title">{{ t("design.section") }}</p>
        <p>{{ t("design.body") }}</p>
        <p class="text-sm text-muted">{{ t("design.muted") }}</p>
        <div class="flex gap-2">
          <span class="crud-status active">{{ t("crud.active") }}</span>
          <span class="crud-status">{{ t("crud.inactive") }}</span>
        </div>
      </section>
      <section class="panel grid content-start gap-5">
        <h2 class="section-title">{{ t("design.controls") }}</h2>
        <label class="grid min-w-0 gap-2"
          >{{ t("crud.name") }}
          <InputText v-model="sample" class="min-w-0" :placeholder="t('design.placeholder')" />
        </label>
        <label class="flex items-center justify-between"
          >{{ t("portal.dark") }}<ToggleSwitch v-model="preferences.dark"
        /></label>
        <div class="flex flex-wrap gap-3">
          <Button
            as="router-link"
            to="/portal"
            :label="t('portal.dashboard')"
            icon="pi pi-th-large"
          />
          <Button
            severity="secondary"
            :label="t('design.clear')"
            :disabled="!sample"
            @click="sample = ''"
          />
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped lang="scss">
.design-system {
  container-type: inline-size;
}
.panel {
  padding: var(--panel-padding);
}
ul {
  margin-top: 1.25rem;
  @container (min-width: 38rem) {
    grid-template-columns: repeat(5, 1fr);
  }
  @container (min-width: 72rem) {
    grid-template-columns: repeat(10, 1fr);
  }
}
code {
  font-size: 0.85rem;
  color: var(--muted);
}
</style>
