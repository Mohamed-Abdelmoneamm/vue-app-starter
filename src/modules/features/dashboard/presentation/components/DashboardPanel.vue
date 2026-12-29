<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import Button from "primevue/button";
import { useProfile } from "@/stores/profile";
import ExampleOverview from "@features/example/presentation/components/ExampleOverview.vue";

const { t, locale } = useI18n();
const profile = useProfile();
const date = computed(() =>
  new Intl.DateTimeFormat(locale.value, { dateStyle: "full" }).format(new Date()),
);
</script>

<template>
  <div class="grid gap-7">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <div class="min-w-0">
        <h1 class="page-title wrap-anywhere">
          {{ t("portal.greeting", { name: profile.name.split(" ")[0] }) }}
        </h1>
        <p class="mt-2 text-sm text-muted">{{ date }}</p>
      </div>
      <Button
        as="router-link"
        :to="{ name: 'portal-employees-add' }"
        icon="pi pi-plus"
        :label="t('portal.addEmployee')"
      />
    </header>
    <ExampleOverview />
  </div>
</template>
