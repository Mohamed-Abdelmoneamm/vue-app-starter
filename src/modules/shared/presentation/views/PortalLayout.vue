<script setup lang="ts">
import { ref } from "vue";
import { useRoute } from "vue-router";
import { useI18n } from "vue-i18n";
import Drawer from "primevue/drawer";
import { usePreferences } from "@/stores/preferences";
import { useProfile } from "@/stores/profile";
import PreferencesMenu from "@shared/components/PreferencesMenu.vue";
import PortalSearch from "../components/PortalSearch.vue";
import PortalNavigation from "../components/PortalNavigation.vue";

const prefs = usePreferences();
const profile = useProfile();
const route = useRoute();
const { t, locale } = useI18n();
const open = ref(false);
</script>

<template>
  <div class="workspace" :class="{ collapsed: prefs.collapsed }">
    <a class="skip" href="#content">{{ t("portal.skip") }}</a>
    <aside class="desktop-sidebar"><PortalNavigation :compact="prefs.collapsed" /></aside>
    <Drawer
      v-model:visible="open"
      :position="locale === 'ar' ? 'right' : 'left'"
      :header="t('route')"
      class="max-w-[85vw]"
      :close-button-props="{ ariaLabel: t('portal.close') }"
      :pt="{ content: { style: 'padding:0' } }"
    >
      <PortalNavigation @navigate="open = false" />
    </Drawer>
    <div class="min-w-0">
      <header class="bar">
        <button
          class="icon-btn desktop-toggle"
          :aria-label="t(prefs.collapsed ? 'portal.expand' : 'portal.collapse')"
          :aria-expanded="!prefs.collapsed"
          @click="prefs.collapsed = !prefs.collapsed"
        >
          <i class="pi pi-bars" aria-hidden="true"></i>
        </button>
        <button
          class="icon-btn mobile-toggle"
          :aria-label="t('portal.open')"
          :aria-expanded="open"
          @click="open = true"
        >
          <i class="pi pi-bars" aria-hidden="true"></i>
        </button>
        <span class="hidden truncate font-semibold sm:block">{{
          route.meta.titleKey ? t(route.meta.titleKey) : route.meta.title
        }}</span>
        <div class="ms-auto flex shrink-0 items-center gap-2 sm:gap-5">
          <PortalSearch />
          <PreferencesMenu />
          <RouterLink
            to="/portal/profile"
            class="profile"
            :aria-label="t('portal.profile')"
            :title="profile.name"
          >
            <span class="avatar">{{ profile.initials }}</span>
            <span class="hidden max-w-56 lg:grid">
              <bdi class="truncate text-sm font-semibold">{{ profile.name }}</bdi>
              <bdi class="truncate text-xs text-muted">{{ profile.title }}</bdi>
            </span>
          </RouterLink>
        </div>
      </header>
      <main
        id="content"
        tabindex="-1"
        class="portal-content"
        :class="{ account: route.meta.account }"
      >
        <RouterView />
      </main>
    </div>
  </div>
</template>

<style scoped lang="scss">
.skip {
  position: fixed;
  z-index: 2;
  inset-inline-start: 1rem;
  padding: 0.75rem;
  background: var(--surface);
  transform: translateY(-150%);
  &:focus {
    transform: translateY(0);
  }
}
.profile {
  display: flex;
  gap: 0.75rem;
  align-items: center;
  @media (min-width: 1024px) {
    padding-inline-start: 1.25rem;
    border-inline-start: 1px solid var(--line);
  }
}
@media (prefers-reduced-motion: no-preference) {
  .workspace {
    transition: grid-template-columns 0.2s ease;
  }
}
.workspace {
  display: grid;
  grid-template-columns: 244px minmax(0, 1fr);
  min-height: 100dvh;
  &.collapsed {
    grid-template-columns: 78px minmax(0, 1fr);
  }
}
.desktop-sidebar {
  position: sticky;
  top: 0;
  height: 100dvh;
}
.bar {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 72px;
  padding-inline: clamp(12px, 3vw, 40px);
  background: var(--surface);
  border-bottom: 1px solid var(--line);
}
.avatar {
  display: grid;
  place-items: center;
  background: var(--soft);
  color: var(--accent);
  width: 38px;
  height: 38px;
  border-radius: 50%;
  font-size: 0.9rem;
  font-weight: 700;
}
.portal-content {
  padding: clamp(16px, 3vw, 44px);
  &:not(.account) {
    max-width: 1330px;
    margin: auto;
  }
}
.mobile-toggle {
  display: none;
}
@media (max-width: 960px) {
  .workspace,
  .workspace.collapsed {
    grid-template-columns: 100%;
  }
  .desktop-sidebar,
  .desktop-toggle {
    display: none;
  }
  .mobile-toggle {
    display: inline-flex;
  }
  .bar {
    height: 64px;
    gap: 6px;
  }
}
</style>
