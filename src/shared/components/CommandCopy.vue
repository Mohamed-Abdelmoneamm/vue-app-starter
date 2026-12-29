<script setup lang="ts">
import { useToast } from "primevue/usetoast";
import { useI18n } from "vue-i18n";
const props = defineProps<{ command: string }>();
const { t } = useI18n();
const toast = useToast();
async function copy() {
  try {
    await navigator.clipboard.writeText(props.command);
    toast.add({ severity: "success", summary: t("copied"), life: 1600 });
  } catch {
    toast.add({ severity: "warn", summary: t("copyManually"), life: 4000 });
  }
}
</script>

<template>
  <div class="command flex items-center justify-between gap-2" dir="ltr">
    <code class="wrap-anywhere"
      ><span class="text-accent select-none" aria-hidden="true">$ </span>{{ command }}</code
    >
    <button
      class="icon-btn"
      :aria-label="t('copy') + ' ' + command"
      :title="t('copy')"
      @click="copy"
    >
      <i class="pi pi-copy" aria-hidden="true"></i>
    </button>
  </div>
</template>

<style scoped lang="scss">
.command {
  background: var(--code);
  font-size: 0.88rem;
  padding: 3px 4px 3px 16px;
  border-radius: 10px;
  @media (max-width: 440px) {
    font-size: 0.75rem;
    padding-inline-start: 10px;
  }
}
</style>
