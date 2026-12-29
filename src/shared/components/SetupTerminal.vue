<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useI18n } from "vue-i18n";

const props = defineProps<{
  lines: string[][];
  name: string;
  example: boolean;
  copied: boolean;
}>();
defineEmits<{ useExample: [] }>();
const paused = defineModel<boolean>("paused", { required: true });
const { t } = useI18n();
// Reveal the demo once. Further edits and clearing the field should be instant.
const intro = ref(true);
watch(
  [paused, () => props.example],
  () => {
    intro.value = false;
  },
  { once: true },
);
const motionLabel = computed(() => t(paused.value ? "resumeMotion" : "pauseMotion"));
const status = computed(() => {
  if (props.example) return t("examplePreview");
  if (!props.lines.length) return t("waitingForName");
  return t(props.copied ? "pasteNext" : "readyToCopy");
});
</script>

<template>
  <figure class="terminal" :class="{ example, copied, intro }" dir="ltr">
    <figcaption>
      <span class="dots" aria-hidden="true"></span>
      <span class="shell-icon" aria-hidden="true">&gt;_</span>
      {{ t("terminal") }}
      <button
        class="motion"
        type="button"
        :title="motionLabel"
        :aria-label="motionLabel"
        @click="paused = !paused"
      >
        <i :class="paused ? 'pi pi-play' : 'pi pi-pause'" aria-hidden="true"></i>
      </button>
    </figcaption>
    <div class="preview">
      <code
        v-for="(line, index) in lines"
        :key="index"
        :style="{ '--line-index': index, '--chars': line.join(' ').length }"
      >
        <template v-for="(word, position) in line" :key="position">
          {{ position ? " " : ""
          }}<span
            :class="{
              argument: position > 0 && (word === name || word === '../' + name),
              flag: word.startsWith('--') || word === '&&',
            }"
            >{{ word }}</span
          >
        </template>
      </code>
      <slot />
      <div class="prompt" aria-hidden="true"><span class="cursor"></span></div>
    </div>
    <footer dir="auto">
      <span class="status" role="status">
        <i v-if="copied" class="pi pi-check-circle" aria-hidden="true"></i>
        <i v-else-if="!lines.length" class="pi pi-info-circle" aria-hidden="true"></i>
        <span v-else class="signal" aria-hidden="true"></span>
        {{ status }}
      </span>
      <button v-if="example" type="button" class="use-example" @click="$emit('useExample')">
        {{ t("useExample") }}
        <i class="pi pi-arrow-up-left rtl:-scale-x-100" aria-hidden="true"></i>
      </button>
      <bdi v-else-if="lines.length && !copied" class="folder" dir="ltr">{{ name }}</bdi>
    </footer>
  </figure>
</template>

<style scoped lang="scss">
.terminal {
  position: relative;
  border-radius: 18px;
  background: linear-gradient(120deg, #101b27, #080f18 80%);
  color: #e0ebf6;
  box-shadow:
    0 24px 50px -22px #030c1670,
    0 0 45px #42b88310,
    inset 0 0 0 1px #384b60;
}
figcaption,
footer,
.status,
.use-example {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}
figcaption {
  position: relative;
  justify-content: center;
  height: 3.1rem;
  background: #afcfff0b;
  border-bottom: 1px solid #ffffff14;
  border-radius: 18px 18px 0 0;
  font-size: 0.85rem;
  color: #c4d3e4;
}
.shell-icon {
  font:
    600 0.875rem ui-monospace,
    monospace;
  color: #8fa6bf;
}
.dots {
  position: absolute;
  left: 20px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #ff776f;
  box-shadow:
    17px 0 #f6c65b,
    34px 0 var(--vue-green);
}
.motion {
  position: absolute;
  right: 0.45rem;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: var(--radius);
  i {
    font-size: 0.82rem;
  }
  &:hover,
  &:focus-visible {
    color: #61dba6;
    background: #ffffff0a;
  }
}
.preview {
  font-size: clamp(0.8rem, 1.06vw, 0.88rem);
  padding: 1.35rem clamp(1rem, 1.8vw, 1.5rem);
  min-height: 13rem;
  overflow-wrap: anywhere;
  line-height: 2.05;
  code,
  .prompt {
    position: relative;
    padding-left: 1.2rem;
    width: fit-content;
    max-width: 100%;
    &::before {
      content: "❯";
      color: #708aa5;
      position: absolute;
      left: 0;
      user-select: none;
      font-size: 0.85em;
    }
  }
  code {
    display: block;
  }
  code span {
    display: inline-block;
    max-width: 100%;
    &:first-child {
      color: #61dba6;
    }
  }
  .argument {
    color: #93c7ff;
  }
  .flag {
    color: #9faec3;
  }
}
.preview .prompt {
  height: 1.9em;
  display: flex;
  align-items: center;
  &::before {
    color: #61dba6;
  }
}
.cursor {
  width: 0.58em;
  height: 1.15em;
  background: #61dba6;
  box-shadow: 0 0 10px #42b88380;
}
footer {
  min-height: 3rem;
  padding: 0.25rem clamp(1rem, 1.8vw, 1.5rem);
  border-top: 1px solid #ffffff14;
  font-size: 0.8rem;
  justify-content: space-between;
  color: #b3c3d6;
}
.status {
  flex-shrink: 0;
  max-width: 100%;
}
.signal {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #61dba6;
}
.example .signal {
  background: #90c4fc;
}
.folder {
  font:
    0.8rem ui-monospace,
    monospace;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.use-example {
  color: #61dba6;
  min-height: 2.5rem;
  font-weight: 600;
  i {
    font-size: 0.72rem;
  }
  &:hover {
    text-decoration: underline;
    text-underline-offset: 4px;
  }
}
.copied .status {
  color: #61dba6;
}

@media (prefers-reduced-motion: no-preference) {
  .terminal {
    animation: arrive 0.72s var(--ease-out);
  }
  .intro.example code {
    animation: type-in 0.36s steps(var(--chars)) calc(0.22s + var(--line-index) * 0.34s) backwards;
    animation-play-state: var(--motion);
  }
  .intro.example .prompt {
    animation: type-in 0.15s 1.9s backwards;
    animation-play-state: var(--motion);
  }
  .cursor {
    animation: blink 1.1s steps(2, jump-none) infinite;
    animation-play-state: var(--motion);
  }
  .copied .status {
    animation: rise 0.32s var(--ease-out);
  }
}
@media (prefers-reduced-motion: reduce) {
  .motion {
    display: none;
  }
}
@media (max-width: 390px) {
  footer {
    font-size: 0.74rem;
  }
  .use-example i {
    display: none;
  }
}
@keyframes arrive {
  from {
    opacity: 0;
    transform: perspective(900px) rotateY(-12deg) rotateX(7deg) translateY(28px) scale(0.93);
  }
  70% {
    opacity: 1;
    transform: perspective(900px) rotateY(1deg) translateY(-3px);
  }
}
@keyframes type-in {
  from {
    clip-path: inset(0 100% 0 0);
  }
  to {
    clip-path: inset(0);
  }
}
@keyframes blink {
  50% {
    opacity: 0;
  }
}
</style>
