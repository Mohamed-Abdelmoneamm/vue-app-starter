<script setup lang="ts">
import { useRouter, useRoute } from "vue-router";
import { useI18n } from "vue-i18n";
import { useSession } from "@/stores/session";
import { portalPages } from "@/router/routes/features";
import { env } from "@base/Core/Config";
import mark from "/mark.svg";

defineProps<{ compact?: boolean }>();
const emit = defineEmits<{ navigate: [] }>();
const { t } = useI18n();
const route = useRoute();
const router = useRouter();
const session = useSession();
const groups = [
  {
    label: "portal.workspace",
    pages: portalPages.filter((page) => page.meta?.icon && !page.meta.account),
  },
  {
    label: "portal.account",
    pages: portalPages.filter((page) => page.meta?.icon && page.meta.account),
  },
];
function logout() {
  session.logout();
  void router.replace({ name: "login" });
}
</script>

<template>
  <nav class="sidebar" :class="{ compact }" :aria-label="t('route')">
    <RouterLink class="brand" :aria-label="env.appName" to="/portal" @click="emit('navigate')">
      <img :src="mark" width="32" height="32" alt="" /><span v-if="!compact">{{
        env.appName
      }}</span>
    </RouterLink>
    <div v-for="group in groups" :key="group.label" class="nav-group">
      <p v-if="!compact">{{ t(group.label) }}</p>
      <RouterLink
        v-for="page in group.pages"
        :key="page.path"
        :to="{ name: page.name }"
        class="nav-item"
        :class="{ selected: route.meta.section === page.meta?.section }"
        :title="page.meta?.titleKey ? t(page.meta.titleKey) : page.meta?.title"
        @click="emit('navigate')"
      >
        <i :class="page.meta?.icon" aria-hidden="true"></i>
        <span :class="{ 'sr-only': compact }">{{
          page.meta?.titleKey ? t(page.meta.titleKey) : page.meta?.title
        }}</span>
      </RouterLink>
    </div>
    <div class="logout">
      <button class="nav-item" :title="t('portal.logout')" @click="logout">
        <i class="pi pi-sign-out" aria-hidden="true"></i>
        <span :class="{ 'sr-only': compact }">{{ t("portal.logout") }}</span>
      </button>
    </div>
  </nav>
</template>

<style scoped lang="scss">
.sidebar {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: auto;
  padding: 0 14px 16px;
  border-inline-end: 1px solid var(--line);
  background: var(--surface);
}
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.125rem;
  font-weight: 650;
  border-bottom: 1px solid var(--line);
  letter-spacing: -0.025em;
  min-height: 72px;
  padding-inline: 10px;
  overflow-wrap: anywhere;
  img {
    flex-shrink: 0;
  }
}
.nav-group {
  padding-block: 22px;
  display: grid;
  gap: 5px;
  & + .nav-group {
    border-top: 1px solid var(--line);
  }
  p {
    padding-inline: 14px;
    margin-bottom: 8px;
    font-size: 0.72rem;
    text-transform: uppercase;
    font-weight: 550;
    letter-spacing: 0.12em;
    opacity: 0.8;
    color: var(--muted);
  }
}
.nav-item {
  display: flex;
  align-items: center;
  gap: 14px;
  border-radius: 10px;
  min-height: 45px;
  padding: 8px 14px;
  font-size: 0.93rem;
  font-weight: 520;
  color: var(--muted);
  width: 100%;
  overflow-wrap: anywhere;
  &:hover {
    background: var(--bg);
    color: var(--ink);
  }
  &.selected {
    color: var(--accent);
    background: var(--soft);
    font-weight: 630;
  }
}
.logout {
  margin-top: auto;
  border-top: 1px solid var(--line);
  padding-top: 14px;
  button {
    text-align: start;
  }
}
.compact .nav-item,
.compact .brand {
  justify-content: center;
  padding-inline: 0;
}
</style>
