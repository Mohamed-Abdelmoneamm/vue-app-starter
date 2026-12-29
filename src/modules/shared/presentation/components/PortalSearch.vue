<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
import { useRouter } from "vue-router";
import { useI18n } from "vue-i18n";
import Dialog from "primevue/dialog";
import InputText from "primevue/inputtext";
import { portalPages } from "@/router/routes/features";

const { t } = useI18n();
const router = useRouter();
const open = ref(false);
const query = ref("");
const matches = computed(() => {
  const term = query.value.trim().toLowerCase();
  return portalPages
    .filter((page) => page.meta?.icon)
    .map(({ name, meta }) => ({
      name,
      icon: meta?.icon,
      label: meta?.titleKey ? t(meta.titleKey) : meta?.title,
    }))
    .filter((page) => page.label?.toLowerCase().includes(term));
});

function shortcut(event: KeyboardEvent) {
  if (
    (event.metaKey || event.ctrlKey) &&
    event.code === "KeyK" &&
    !document.querySelector('[aria-modal="true"]')
  ) {
    event.preventDefault();
    open.value = true;
  }
}
function firstMatch() {
  const page = matches.value[0];
  if (page) {
    open.value = false;
    void router.push({ name: page.name });
  }
}
onMounted(() => window.addEventListener("keydown", shortcut));
onUnmounted(() => window.removeEventListener("keydown", shortcut));
</script>

<template>
  <button
    class="icon-btn trigger"
    :aria-label="t('portal.navigation')"
    aria-keyshortcuts="Control+k Meta+k"
    @click="open = true"
  >
    <i class="pi pi-search" aria-hidden="true"></i>
    <span>{{ t("portal.navigation") }}</span>
    <kbd dir="ltr">Ctrl K</kbd>
  </button>
  <Dialog
    v-model:visible="open"
    modal
    :header="t('portal.search')"
    class="w-[min(460px,92vw)]"
    @hide="query = ''"
  >
    <InputText
      v-model="query"
      autofocus
      type="search"
      :aria-label="t('portal.search')"
      :placeholder="t('portal.navigation')"
      class="mb-3 w-full"
      @keydown.enter.prevent="firstMatch"
    />
    <RouterLink
      v-for="page in matches"
      :key="page.name"
      :to="{ name: page.name }"
      class="result"
      @click="open = false"
    >
      <i :class="page.icon" aria-hidden="true"></i>{{ page.label }}
    </RouterLink>
    <p v-if="!matches.length" role="status" class="p-3 text-muted">{{ t("portal.noMatches") }}</p>
  </Dialog>
</template>

<style scoped lang="scss">
.result {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem;
  border-radius: 0.5rem;
  overflow-wrap: anywhere;
  &:hover,
  &:focus-visible {
    background: var(--soft);
  }
}
.trigger {
  span,
  kbd {
    display: none;
  }
  @media (min-width: 1100px) {
    gap: 0.75rem;
    background: var(--bg);
    padding-inline: 0.85rem;
    font-size: 0.85rem;
    span,
    kbd {
      display: inline;
    }
    kbd {
      border: 1px solid var(--line);
      background: var(--surface);
      font-size: 0.75rem;
      padding: 0.1rem 0.35rem;
      border-radius: 0.3rem;
      margin-inline-start: 1rem;
    }
  }
}
</style>
