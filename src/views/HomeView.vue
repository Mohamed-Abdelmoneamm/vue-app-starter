<script setup lang="ts">
import { ref, computed } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";
import Button from "primevue/button";
import Dialog from "primevue/dialog";
import InputText from "primevue/inputtext";
import CommandCopy from "@shared/components/CommandCopy.vue";
import artwork from "@/assets/stack.svg";

const { t } = useI18n();
const router = useRouter();
const visible = ref(false);
const local = ref(false);
const name = ref("products");
const valid = computed(
  () =>
    /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name.value) &&
    !["src", "assets", "api"].includes(name.value) &&
    !/-(add|show|edit)$/.test(name.value) &&
    !router.hasRoute(name.value) &&
    !router.hasRoute("portal-" + name.value),
);
const commands = [
  { title: "dev", command: "npm run dev", icon: "play" },
  { title: "generate", command: "npm run feature -- products", icon: "folder-plus" },
  { title: "check", command: "npm run check", icon: "check-circle" },
];
</script>

<template>
  <section class="hero panel">
    <div class="relative z-1">
      <p class="eyebrow inline-flex items-center gap-2 text-accent" dir="ltr">
        <span class="size-2 rounded-full bg-emerald-500"></span> Vue 3 + TypeScript
      </p>
      <h1>{{ t("headline") }}</h1>
      <p class="intro text-muted">{{ t("intro") }}</p>
      <div class="mt-7 flex flex-wrap gap-3">
        <Button icon="pi pi-plus" :label="t('new')" @click="visible = true" />
        <Button
          as="router-link"
          to="/example"
          severity="secondary"
          :label="t('view')"
          icon="pi pi-arrow-up-right"
          icon-pos="right"
        />
      </div>
    </div>
    <img class="art" :src="artwork" alt="" />
  </section>
  <h2 class="mt-10 mb-4 text-xl font-semibold">{{ t("commands") }}</h2>
  <div class="panel px-5 sm:px-7">
    <div
      v-for="item in commands"
      :key="item.title"
      class="command-row grid items-center gap-3 border-b border-line py-4 last:border-0 md:grid-cols-2"
    >
      <div class="flex items-center gap-3 font-medium">
        <i :class="['pi', 'text-accent', 'pi-' + item.icon]" aria-hidden="true"></i>
        {{ t(item.title) }}
      </div>
      <CommandCopy :command="item.command" />
    </div>
  </div>
  <ul
    class="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-muted"
    dir="ltr"
    :aria-label="t('stack')"
  >
    <li
      v-for="tool in [
        'Vite',
        'Pinia',
        'Vue Router',
        'PrimeVue',
        'Tailwind CSS',
        'SCSS',
        'Axios',
        'Vue I18n',
        'Vitest',
      ]"
      :key="tool"
    >
      {{ tool }}
    </li>
  </ul>
  <Dialog v-model:visible="visible" modal :header="t('new')" class="w-[min(440px,92vw)]">
    <div class="grid gap-3">
      <label for="feature">{{ t("name") }}</label>
      <InputText
        id="feature"
        v-model.trim="name"
        dir="ltr"
        autofocus
        :invalid="!valid"
        aria-describedby="feature-help"
      />
      <label class="flex items-center gap-2"
        ><input v-model="local" type="checkbox" />{{ t("crud.useLocal") }}</label
      >
      <p id="feature-help" class="text-sm text-muted">
        {{ valid ? t("steps", { path: "/" + name }) : t("hint") }}
      </p>
      <CommandCopy
        v-if="valid"
        :command="'npm run feature -- ' + name + (local ? ' --local' : '')"
      />
    </div>
  </Dialog>
</template>

<style scoped lang="scss">
@use "@styles/tokens" as *;
.hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background: linear-gradient(105deg, var(--surface) 25%, var(--soft));
  padding: clamp(28px, 5vw, 56px);
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(var(--accent) 0.8px, transparent 1px) 0 0 / 18px 18px;
    opacity: 0.17;
    mask-image: linear-gradient(90deg, transparent 45%, black);
  }
  .eyebrow {
    font-size: 0.85rem;
    font-weight: 620;
  }
  h1 {
    font-size: clamp(2.3rem, 5vw, 3.8rem);
    line-height: 1.15;
    font-weight: 740;
    letter-spacing: -0.06em;
    margin: 15px 0 12px;
  }
  .intro {
    max-width: min(55%, 440px);
    font-size: 1.05rem;
    line-height: 1.65;
  }
  .art {
    position: absolute;
    width: 43%;
    inset-inline-end: 2%;
    top: 50%;
    transform: translateY(-50%);
  }
  :deep(.p-button) {
    font-size: 0.92rem;
    border-radius: 10px;
    font-weight: 550;
    padding: 0.8rem 1.15rem;
  }
  @include compact {
    padding: 26px 22px;
    .intro {
      max-width: 100%;
      font-size: 1rem;
    }
    .art {
      display: none;
    }
    :deep(.p-button) {
      flex: auto;
    }
  }
}
:global([dir="rtl"] .hero::before) {
  transform: scaleX(-1);
}
</style>
