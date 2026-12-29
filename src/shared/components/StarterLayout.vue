<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { author, env } from "@base/Core/Config";
import PreferencesMenu from "./PreferencesMenu.vue";
import mark from "/mark.svg";

const { t } = useI18n();
</script>

<template>
  <div class="starter">
    <header>
      <div class="container-width bar">
        <RouterLink to="/" class="brand">
          <img :src="mark" width="32" height="29" alt="" /><bdi>{{ env.appName }}</bdi>
        </RouterLink>
        <nav :aria-label="t('route')">
          <RouterLink to="/">{{ t("start") }}</RouterLink>
          <RouterLink v-if="$route.name !== 'login'" to="/portal" class="portal-link">
            {{ t("portal.title") }}
            <i class="pi pi-arrow-up-right rtl:-scale-x-100" aria-hidden="true"></i>
          </RouterLink>
        </nav>
        <div class="tools"><PreferencesMenu /></div>
      </div>
    </header>
    <main class="container-width"><slot /></main>
    <footer class="container-width">
      <span
        >{{ t("by") }} <bdi>{{ author }}</bdi></span
      >
      <span class="inline-flex items-center gap-2" dir="ltr"
        ><i class="pi pi-code" aria-hidden="true"></i> Vue 3 + TypeScript</span
      >
    </footer>
  </div>
</template>

<style scoped lang="scss">
.starter {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
}
header {
  border-block-end: 1px solid var(--line);
}
.bar,
.brand,
nav,
.tools,
footer {
  display: flex;
  align-items: center;
}
.bar {
  gap: clamp(1.4rem, 4vw, 4rem);
  min-height: 72px;
}
.brand {
  font-size: 1.2rem;
  font-weight: 650;
  letter-spacing: -0.025em;
  gap: 10px;
  overflow-wrap: anywhere;
  img {
    flex-shrink: 0;
  }
}
nav {
  gap: 1.75rem;
  align-self: stretch;
  align-items: stretch;
  font-size: 0.875rem;
  color: var(--muted);
  font-weight: 480;
  a {
    display: flex;
    align-items: center;
    position: relative;
    white-space: nowrap;
    &:hover,
    &.router-link-active {
      color: var(--ink);
    }
    &.router-link-active::after {
      content: "";
      height: 2px;
      position: absolute;
      bottom: -1px;
      inset-inline: 0;
      background: var(--accent);
    }
  }
}
.tools {
  margin-inline-start: auto;
  flex-shrink: 0;
}
.portal-link {
  gap: 0.45rem;
  i {
    font-size: 0.75rem;
  }
}
main {
  flex: 1;
}
footer {
  margin-top: 2rem;
  padding-block: 1.4rem;
  border-top: 1px solid var(--line);
  font-size: 0.82rem;
  color: var(--muted);
  justify-content: space-between;
  gap: 0.6rem;
  flex-wrap: wrap;
  bdi {
    color: var(--ink);
    font-weight: 480;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .portal-link i {
    transition: transform 0.3s var(--ease-out);
  }
  .portal-link:hover i {
    transform: translate(2px, -2px);
  }
  .portal-link:dir(rtl):hover i {
    transform: translate(-2px, -2px);
  }
  nav a.router-link-active::after {
    animation: underline-in 0.35s var(--ease-out);
  }
}
@keyframes underline-in {
  from {
    transform: scaleX(0);
  }
}
@media (max-width: 760px) {
  .bar {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 0 0.35rem;
    padding-block-start: 0.85rem;
  }
  .brand {
    font-size: 1.05rem;
    gap: 7px;
    img {
      width: 26px;
    }
  }
  .tools {
    grid-area: 1/2;
    justify-self: end;
  }
  nav {
    grid-row: 2;
    grid-column: 1/-1;
    justify-self: start;
    gap: clamp(0.7rem, 4vw, 1.25rem);
    font-size: clamp(0.76rem, 3.6vw, 0.85rem);
    height: 3.25rem;
  }
}
</style>
