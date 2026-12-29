<script setup lang="ts">
import { computed, nextTick, ref, reactive } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";
import InputText from "primevue/inputtext";
import StarterLayout from "@shared/components/StarterLayout.vue";
import SetupTerminal from "@shared/components/SetupTerminal.vue";
import StarterWaves from "@shared/components/StarterWaves.vue";
import CommandCopy from "@shared/components/CommandCopy.vue";
import { author, env } from "@base/Core/Config";

const { t } = useI18n();
const router = useRouter();
const initials = author
  .split(" ")
  .map((word) => word[0])
  .join("");
const paused = ref(false);
const copied = ref(false);
const mode = ref<"project" | "feature">("project");
const project = computed(() => mode.value === "project");
const local = ref(true);
const starterDir = import.meta.env.STARTER_DIR;
const exampleName = "my-app";
const names = reactive({ project: "", feature: "products" });
const name = computed(() =>
  project.value ? names.project.trim().replace(/\s+/g, "-") : names.feature.trim(),
);

const showExample = computed(() => project.value && !name.value);
const previewName = computed(() => (showExample.value ? exampleName : name.value));

async function setName(value: string) {
  names[mode.value] = value;
  await nextTick();
  const field = document.querySelector<HTMLInputElement>("#name");
  field?.focus();
  field?.select();
}

const valid = computed(() => {
  const slug = name.value;
  if (project.value) return slug.length <= 100 && /^[\p{L}\p{N}][\p{L}\p{M}\p{N}._-]*$/u.test(slug);
  if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(slug)) return false;
  return (
    !["example", "src", "assets", "api", "portal", "start", "index", "auth"].includes(slug) &&
    !/-(add|show|edit)$/.test(slug) &&
    !router.hasRoute(slug) &&
    !router.hasRoute("portal-" + slug)
  );
});
const lines = computed(() => {
  if (!valid.value && !showExample.value) return [];
  if (!project.value) {
    const args = ["npm", "run", "feature", "--", name.value];
    if (local.value) args.push("--local");
    return [args];
  }
  return [
    ...(starterDir ? [["cd", starterDir, "&&"]] : []),
    ["npm", "run", "create", "--", previewName.value, "--working-tree &&"],
    ["cd", "../" + previewName.value, "&&"],
    ["npm", "ci", "&&"],
    ["npm", "run", "dev"],
  ];
});
const command = computed(() =>
  valid.value ? lines.value.map((line) => line.join(" ")).join("\n") : "",
);

const commands = [
  { title: "install", command: "npm ci", icon: "download" },
  { title: "dev", command: "npm run dev", icon: "play" },
  { title: "check", command: "npm run check", icon: "check-circle" },
  { title: "build", command: "npm run build", icon: "box" },
];
</script>

<template>
  <StarterLayout class="home" :class="{ paused }">
    <StarterWaves full-page />
    <section class="setup">
      <div>
        <p class="byline">
          <span aria-hidden="true">{{ initials }}</span>
          <span
            >{{ t("by") }} <bdi>{{ author }}</bdi></span
          >
        </p>
        <h1>
          {{ t(project ? "headline" : "featureHeadline") }}
          <span>{{ project ? "Vue" : t("feature") }}</span>
        </h1>
        <p class="description">
          {{ t(project ? (starterDir ? "localIntro" : "intro") : "featureIntro") }}
        </p>
        <label for="name">{{ t(project ? "projectName" : "name") }}</label>
        <form class="builder" @submit.prevent>
          <div class="name-input">
            <i :class="project ? 'pi pi-folder' : 'pi pi-box'" aria-hidden="true"></i>
            <InputText
              id="name"
              :placeholder="project ? t('projectPlaceholder', { name: exampleName }) : 'products'"
              v-model="names[mode]"
              dir="ltr"
              class="w-full"
              :invalid="!valid && !!name"
              :aria-invalid="!valid && !!name"
              :aria-describedby="!valid && name ? 'name-error' : undefined"
              autocomplete="off"
              autocapitalize="none"
              spellcheck="false"
              @focus="!project && ($event.target as HTMLInputElement).select()"
              @keydown.esc="setName('')"
            />
            <button
              v-if="names[mode]"
              type="button"
              class="clear-name"
              :aria-label="t('design.clear')"
              @click="setName('')"
            >
              <i class="pi pi-times" aria-hidden="true"></i>
            </button>
          </div>
          <CommandCopy
            v-model:copied="copied"
            :command="command"
            :label="t(project ? 'copyAll' : 'copy')"
          />
        </form>
        <p v-if="!valid && name" id="name-error" role="alert">
          {{ t(project ? "projectHint" : "hint") }}
        </p>
        <label v-if="!project" class="local">
          <input v-model="local" type="checkbox" class="size-4 accent-accent" />
          {{ t("crud.useLocal") }}
        </label>
        <button type="button" class="switch-mode" @click="mode = project ? 'feature' : 'project'">
          <i v-if="!project" class="pi pi-arrow-left rtl:-scale-x-100" aria-hidden="true"></i>
          {{ t(project ? "new" : "project") }}
          <i v-if="project" class="pi pi-arrow-right rtl:-scale-x-100" aria-hidden="true"></i>
        </button>
      </div>
      <SetupTerminal
        v-model:paused="paused"
        :lines="lines"
        :name="previewName"
        :example="showExample"
        :copied="copied"
        @use-example="setName(exampleName)"
      >
        <p v-if="!project && valid" class="destination">
          <span v-if="!local">VITE_API_BASE_URL = {{ env.apiBaseUrl }}<br /></span>
          <span dir="auto">{{ t("steps", { path: "/portal/" + name }) }}</span>
        </p>
      </SetupTerminal>
    </section>
    <section aria-labelledby="commands">
      <h2 id="commands" class="section-title">{{ t("commands") }}</h2>
      <ul>
        <li v-for="item in commands" :key="item.command">
          <CommandCopy :command="item.command">
            <i :class="['pi', 'pi-' + item.icon]" aria-hidden="true"></i>
            <span>{{ t(item.title) }}</span>
            <code dir="ltr">{{ item.command }}</code>
          </CommandCopy>
        </li>
      </ul>
    </section>
  </StarterLayout>
</template>

<style scoped lang="scss">
.home {
  position: relative;
  isolation: isolate;
  overflow: clip;
  --motion: running;
  --wave-duration: 6s;
  &.paused {
    --motion: paused;
  }
}
.byline {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  margin-block-end: 1.1rem;
  color: var(--muted);
  font-size: 0.94rem;
  span:first-child {
    display: grid;
    place-items: center;
    flex-shrink: 0;
    width: 2.35rem;
    aspect-ratio: 1;
    border-radius: 50%;
    background: var(--soft);
    color: var(--accent);
    font-size: 0.85rem;
    font-weight: 700;
  }
  bdi {
    display: inline-block;
    color: var(--ink);
    font-size: clamp(0.94rem, 1.4vw, 1.08rem);
    font-weight: 650;
  }
}
.setup {
  display: grid;
  grid-template-columns: minmax(0, 0.94fr) minmax(0, 1.06fr);
  gap: clamp(2rem, 5vw, 4.5rem);
  align-items: center;
  padding-block: clamp(3rem, 4.5vw, 4.5rem);
}
h1 {
  font-size: clamp(2.5rem, 4.2vw, 3.5rem);
  font-weight: 680;
  line-height: 1.13;
  letter-spacing: -0.055em;
  span {
    color: var(--accent);
  }
  &:dir(rtl) {
    line-height: 1.4;
  }
}
.description {
  max-width: 41ch;
  margin-block: 1rem 1.75rem;
  color: var(--muted);
  font-size: 1.0625rem;
  line-height: 1.65;
}
label,
.switch-mode {
  font-size: 0.9rem;
  font-weight: 550;
}
.builder {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0.65rem;
  margin-block-start: 0.5rem;
  :deep(.p-button) {
    min-width: 11rem;
    font-size: 0.925rem;
    min-height: 46px;
    &:disabled {
      opacity: 0.75;
    }
  }
}
#name-error {
  margin-block-start: 0.6rem;
  font-size: 0.875rem;
  color: var(--danger);
}
.switch-mode,
.local {
  margin-block-start: 1.1rem;
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
}
.local {
  display: flex;
}
.switch-mode {
  color: var(--accent);
  &:hover {
    text-decoration: underline;
    text-underline-offset: 4px;
  }
  i {
    font-size: 0.8rem;
  }
}
.name-input {
  min-width: 0;
  position: relative;
  display: flex;
  align-items: center;
  color: var(--muted);
  > i {
    position: absolute;
    inset-inline-start: 0.95rem;
    pointer-events: none;
  }
  &:focus-within > i {
    color: var(--accent);
  }
  input {
    min-height: 48px;
    padding-inline: 2.65rem;
    min-width: 0;
  }
  &:dir(rtl) input:placeholder-shown {
    direction: rtl;
    text-align: right;
  }
}
.clear-name {
  position: absolute;
  inset-inline-end: 0.25rem;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: var(--radius);
  i {
    font-size: 0.8rem;
  }
  &:hover {
    color: var(--ink);
    background: var(--soft);
  }
}
.destination {
  color: #a6bacf;
  margin-top: 1rem;
}
ul {
  margin-block-start: 1rem;
}
li {
  border-top: 1px solid var(--line);
}
li button {
  display: grid;
  width: 100%;
  text-align: start;
  grid-template-columns: auto 1fr auto auto;
  gap: 1rem;
  padding-block: 0.52rem;
  align-items: center;
  font-size: 0.95rem;
  > i {
    color: var(--accent);
    text-align: center;
    width: 1.25rem;
  }
  code {
    font-size: 0.9rem;
    color: var(--muted);
    user-select: text;
  }
  &:is(:hover, :focus-visible, .copied) {
    background: linear-gradient(
      90deg,
      transparent,
      color-mix(in srgb, var(--vue-green) 6%, transparent),
      transparent
    );
    code {
      color: var(--accent);
    }
  }
}
@media (prefers-reduced-motion: no-preference) {
  .setup > div:first-child {
    animation: rise 0.5s var(--ease-out);
  }
  .byline span:first-child {
    animation: avatar-glow 5s ease-in-out -1.9s infinite;
    animation-play-state: var(--motion);
  }
  .byline bdi,
  h1 span {
    --base: var(--accent);
    --shine: color-mix(in srgb, var(--accent) 25%, var(--ink));
    background: linear-gradient(105deg, var(--base) 32%, var(--shine) 50%, var(--base) 68%);
    background-size: 260% 100%;
    background-clip: text;
    color: transparent;
    animation: gleam 5s ease-in-out infinite;
    animation-play-state: var(--motion);
  }
  .byline bdi {
    --base: color-mix(in srgb, var(--ink) 88%, var(--accent));
    --shine: var(--accent);
    animation-delay: -1.9s;
  }
  .clear-name {
    animation: rise 0.2s var(--ease-out);
  }
  li button > i {
    transition: transform 0.23s var(--ease-out);
  }
  li button:is(:hover, :focus-visible) > i {
    transform: scale(1.16);
  }
  .switch-mode i {
    transition: translate 0.25s var(--ease-out);
  }
  .switch-mode:is(:hover, :focus-visible) {
    .pi-arrow-right {
      translate: 4px;
    }
    .pi-arrow-left {
      translate: -4px;
    }
    &:dir(rtl) i {
      translate: -4px;
    }
    &:dir(rtl) .pi-arrow-left {
      translate: 4px;
    }
  }
}
@keyframes avatar-glow {
  40%,
  80% {
    box-shadow: 0 0 0 0 transparent;
  }
  60% {
    box-shadow: 0 0 16px 2px color-mix(in srgb, var(--vue-green) 35%, transparent);
  }
}
@keyframes gleam {
  0%,
  40% {
    background-position: 100% 0;
  }
  80%,
  100% {
    background-position: 0 0;
  }
}
@media (max-width: 900px) {
  .setup {
    max-width: 35rem;
    margin-inline: auto;
    grid-template-columns: minmax(0, 1fr);
    gap: 2rem;
    padding-block: 2.5rem;
  }
}
@media (max-width: 500px) {
  .builder {
    grid-template-columns: 1fr;
  }
  li button {
    gap: 0.25rem 0.75rem;
    grid-template-columns: auto 1fr auto;
    padding-block: 0.875rem;
    code {
      grid-area: 2 / 2;
    }
    :deep(.icon-btn) {
      grid-area: 1 / 3 / 3;
    }
  }
}
</style>
