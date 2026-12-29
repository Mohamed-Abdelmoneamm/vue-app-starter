<script setup lang="ts">
import { nextTick } from "vue";
import { useI18n } from "vue-i18n";
import { useToast } from "primevue/usetoast";
import ToggleSwitch from "primevue/toggleswitch";
import Button from "primevue/button";
import { usePreferences } from "@/stores/preferences";

const prefs = usePreferences();
const { t } = useI18n();
const toast = useToast();

async function reset() {
  prefs.$reset();
  await nextTick();
  toast.add({ severity: "success", summary: t("portal.restored"), life: 2200 });
}
</script>

<template>
  <section class="panel settings">
    <header>
      <div>
        <h1 class="page-title">{{ t("portal.settings") }}</h1>
        <p class="mt-2 text-sm text-muted">{{ t("portal.autoSave") }}</p>
      </div>
      <Button
        severity="secondary"
        outlined
        icon="pi pi-refresh"
        :label="t('portal.reset')"
        @click="reset"
      />
    </header>
    <div class="setting">
      <h2 class="setting-title" id="theme-title">
        <i class="pi pi-palette" aria-hidden="true"></i>{{ t("portal.appearance") }}
      </h2>
      <div class="themes" role="radiogroup" aria-labelledby="theme-title">
        <label
          v-for="dark in [false, true]"
          :key="String(dark)"
          class="theme"
          :class="{ chosen: prefs.dark === dark }"
        >
          <input v-model="prefs.dark" class="sr-only" type="radio" name="theme" :value="dark" />
          <span class="preview" :class="{ night: dark }" aria-hidden="true">
            <span class="rail"></span>
            <span class="blocks"><span></span><span></span><span></span></span>
          </span>
          <span class="theme-label">
            <i :class="dark ? 'pi pi-moon' : 'pi pi-sun'" aria-hidden="true"></i>
            {{ t(dark ? "portal.dark" : "portal.light") }}
            <i
              :class="
                prefs.dark === dark ? 'pi pi-check-circle text-accent' : 'pi pi-circle text-muted'
              "
              class="ms-auto"
              aria-hidden="true"
            ></i>
          </span>
        </label>
      </div>
    </div>
    <div class="setting">
      <label class="setting-title" for="language">
        <i class="pi pi-globe" aria-hidden="true"></i>{{ t("portal.language") }}
      </label>
      <select id="language" v-model="prefs.language" class="crud-select">
        <option value="en" lang="en">English</option>
        <option value="ar" lang="ar">العربية</option>
      </select>
    </div>
    <div class="setting">
      <label class="setting-title" for="compact">
        <i class="pi pi-window-maximize" aria-hidden="true"></i>{{ t("portal.compact") }}
      </label>
      <ToggleSwitch input-id="compact" v-model="prefs.collapsed" />
    </div>
  </section>
</template>

<style scoped lang="scss">
.settings {
  container-type: inline-size;
  padding-inline: var(--panel-padding);
}
header,
.setting {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-block: var(--panel-padding);
}
header {
  flex-wrap: wrap;
}
.setting {
  border-top: 1px solid var(--line);
  select {
    min-width: 12rem;
    cursor: pointer;
  }
}
.setting-title {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  font-size: 1rem;
  font-weight: 560;
  i {
    display: grid;
    place-items: center;
    width: 2.5rem;
    height: 2.5rem;
    flex-shrink: 0;
    background: var(--soft);
    color: var(--accent);
    border-radius: 10px;
    font-size: 1.05rem;
  }
}
.themes {
  width: clamp(23rem, 62%, 48rem);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}
.theme {
  cursor: pointer;
  padding: 0.45rem;
  border: 1px solid var(--field-line);
  border-radius: 12px;
  &:hover,
  &.chosen {
    border-color: var(--accent);
  }
  &.chosen {
    box-shadow: 0 0 0 1px var(--accent);
    background: color-mix(in srgb, var(--accent) 4%, transparent);
  }
  &:has(:focus-visible) {
    outline: 3px solid var(--accent);
    outline-offset: 4px;
  }
}
.theme-label {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.8rem 0.45rem 0.35rem;
  font-size: 0.9rem;
  font-weight: 550;
}
.preview {
  --base: #e8eef3;
  --tile: #fff;
  --detail: #bcc9d7;
  &.night {
    --base: #0c131b;
    --tile: #202c39;
    --detail: #536579;
  }
  display: flex;
  height: clamp(5.5rem, 13cqi, 8.5rem);
  background: var(--base);
  border-radius: 7px;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--detail) 45%, transparent);
}
.rail {
  width: 23%;
  padding: 6% 4%;
  background: var(--tile);
  &::before {
    display: block;
    content: "";
    height: 5px;
    border-radius: 4px;
    background: var(--vue-green);
    box-shadow:
      0 14px var(--detail),
      0 28px var(--detail),
      0 42px var(--detail);
  }
}
.blocks {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 4px 1fr 1.4fr;
  gap: 9%;
  padding: 6%;
  &::before {
    content: "";
    width: 55%;
    border-radius: 4px;
    background: var(--detail);
    grid-column: span 2;
  }
  span {
    background: var(--tile);
    border-radius: 4px;
  }
  span:last-child {
    grid-column: span 2;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .theme {
    transition:
      border-color 0.2s,
      transform 0.2s var(--ease-out);
    &:hover {
      transform: translateY(-2px);
    }
  }
}
@container (max-width: 40rem) {
  .setting:has(.themes, select) {
    flex-direction: column;
    align-items: stretch;
  }
  .themes {
    width: 100%;
    gap: 0.7rem;
  }
  .theme-label {
    padding-inline: 0.1rem;
    font-size: 0.8rem;
    gap: 0.3rem;
  }
}
@container (max-width: 20rem) {
  .theme-label > i:first-child {
    display: none;
  }
}
</style>
