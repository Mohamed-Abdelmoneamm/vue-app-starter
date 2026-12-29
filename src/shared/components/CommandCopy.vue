<script setup lang="ts">
import { onUnmounted, watch } from "vue";
import Button from "primevue/button";
import { useToast } from "primevue/usetoast";
import { useI18n } from "vue-i18n";

const props = defineProps<{ command: string; label?: string }>();
const { t } = useI18n();
const toast = useToast();
const copied = defineModel<boolean>("copied", { default: false });
let timer: ReturnType<typeof setTimeout>;
onUnmounted(() => clearTimeout(timer));
watch(
  () => props.command,
  () => {
    copied.value = false;
  },
);

async function copy() {
  const command = props.command;
  try {
    await navigator.clipboard.writeText(command);
    if (command !== props.command) return;
    copied.value = true;
    clearTimeout(timer);
    timer = setTimeout(() => {
      copied.value = false;
    }, 1600);
  } catch {
    toast.add({ severity: "warn", summary: t("copyManually"), life: 4000 });
  }
}
</script>

<template>
  <Button
    v-if="label"
    type="submit"
    :class="{ copied }"
    :disabled="!command"
    :label="copied ? t('copied') : label"
    :icon="copied ? 'pi pi-check' : 'pi pi-copy'"
    aria-live="polite"
    @click="copy"
  />
  <button
    v-else
    type="button"
    :class="{ copied }"
    :aria-label="t('copy') + ' ' + command"
    :title="copied ? t('copied') : t('copy')"
    @click="copy"
  >
    <slot />
    <span class="icon-btn"
      ><i :class="copied ? 'pi pi-check text-accent' : 'pi pi-copy'" aria-hidden="true"></i
    ></span>
    <span class="sr-only" role="status">{{ copied ? t("copied") : "" }}</span>
  </button>
</template>

<style scoped lang="scss">
button:is(:hover, :focus-visible, .copied) .icon-btn {
  color: var(--accent);
  background: var(--soft);
}
@media (prefers-reduced-motion: no-preference) {
  .copied :deep(.pi-check) {
    animation: confirm 0.32s var(--ease-out);
  }
}
@keyframes confirm {
  from {
    transform: scale(0.5) rotate(-25deg);
  }
  65% {
    transform: scale(1.2);
  }
}
</style>
