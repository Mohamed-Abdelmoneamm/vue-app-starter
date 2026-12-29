<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { useProfile } from "@/stores/profile";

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
    </header>
  </div>
</template>
