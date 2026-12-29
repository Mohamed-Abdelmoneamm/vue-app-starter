<script setup lang="ts">
import Button from "primevue/button";
import { useI18n } from "vue-i18n";
import type { DataState } from "@base/Core/NetworkStructure/Resources/dataState/dataState";

defineProps<{ status: DataState<unknown>["status"]; back?: string }>();
defineEmits<{ retry: [] }>();
const { t } = useI18n();
</script>

<template>
  <div class="grid justify-items-center gap-4 py-10">
    <template v-if="status === 'failed'">
      <p role="alert">{{ t("failed") }}</p>
      <Button :label="t('crud.retry')" @click="$emit('retry')" />
    </template>
    <p v-else role="status">{{ t(status === "empty" ? "empty" : "crud.loading") }}</p>
    <RouterLink v-if="back" :to="back" class="text-accent underline">{{
      t("crud.back")
    }}</RouterLink>
  </div>
</template>
