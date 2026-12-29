<script setup lang="ts">
const { fullPage = false } = defineProps<{ fullPage?: boolean }>();

// Give the page a broad sweep and keep the tighter curve for the profile cover.
const count = fullPage ? 21 : 27;
const curves = Array.from({ length: count }, (_, i) => {
  const t = i / (count - 1);
  if (fullPage) {
    return `M -100 ${112 + t * 125}
      C 75 ${370 - t * 145} 205 ${274 + t * 135} 396 ${367 - t * 40}
      S 660 ${-8 + t * 110} 821 ${86 + t * 53}
      S 980 ${255 - t * 200} 1100 ${74 + t * 92}`;
  }
  return `M 0 ${325 + t * 66}
    C 130 ${480 - t * 120} 220 ${385 - t * 125} 340 ${300 + t * 58}
    S 570 ${135 - t * 162} 715 ${55 + t * 82}
    S 890 ${220 - t * 270} 1020 ${30 + t * 215}`;
});
</script>

<template>
  <svg
    :class="{ page: fullPage }"
    :viewBox="fullPage ? '0 0 1000 650' : '0 0 1000 420'"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient v-if="!fullPage" id="wave-color">
        <stop stop-color="#50aaff" stop-opacity="0" />
        <stop offset=".29" stop-color="var(--vue-green)" />
        <stop offset=".65" stop-color="#4cc4df" />
        <stop offset=".9" stop-color="var(--vue-green)" />
        <stop offset="1" stop-color="var(--vue-green)" stop-opacity="0" />
      </linearGradient>
      <linearGradient v-else id="sweep">
        <stop stop-color="#49b5d8" />
        <stop offset=".2" stop-color="var(--vue-green)" stop-opacity=".16" />
        <stop offset=".4" stop-color="var(--vue-green)" />
        <stop offset=".65" stop-color="#4cc4df" />
        <stop offset="1" stop-color="var(--vue-green)" />
      </linearGradient>
      <g id="strands" fill="none">
        <path v-for="(curve, index) in curves" :key="index" :d="curve" />
      </g>
    </defs>
    <g v-if="fullPage" stroke="url(#sweep)">
      <g class="primary" opacity=".73">
        <use href="#strands" />
        <path
          v-for="index in [3, 10, 17]"
          :key="index"
          :d="curves[index]"
          fill="none"
          pathLength="100"
          class="trail"
          :style="{ '--i': index }"
        />
      </g>
      <g class="secondary" opacity=".31">
        <use href="#strands" transform="translate(1000 298) scale(-1 .89)" />
        <use href="#strands" transform="translate(705 -60) scale(-.8 .48)" />
      </g>
    </g>
    <use v-else href="#strands" stroke="url(#wave-color)" />
  </svg>
</template>

<style scoped lang="scss">
svg {
  position: absolute;
  z-index: -1;
  pointer-events: none;
  background: radial-gradient(ellipse at 60% 50%, #42b88329, transparent 68%);
  mask-image: linear-gradient(transparent, black 13% 85%, transparent);
  &:dir(rtl) {
    scale: -1 1;
  }
}
svg.page {
  inset: 0;
  width: 100%;
  height: 100%;
  background:
    radial-gradient(ellipse at 85% 32%, #42b8831a, transparent 48%),
    radial-gradient(ellipse at 8% 78%, #429eb812, transparent 45%);
  mask-image: linear-gradient(transparent, black 12% 90%, transparent);
}
@media (max-width: 900px) {
  svg.page {
    width: 170%;
    inset-inline-start: -35%;
    opacity: 0.65;
  }
}
path {
  opacity: 0.44;
  stroke-width: 0.85;
}
.trail {
  display: none;
}
@media (prefers-reduced-motion: no-preference) {
  .primary,
  .secondary {
    animation: wave var(--wave-duration, 6s) ease-in-out infinite alternate;
    animation-play-state: var(--motion);
  }
  .secondary {
    animation-direction: alternate-reverse;
    animation-duration: 10s;
  }
  .trail {
    display: block;
    stroke: #6ff4c3;
    stroke-width: 1.4;
    opacity: 0.55;
    stroke-linecap: round;
    stroke-dasharray: 2 98;
    animation: stream 7s linear calc(var(--i) * -0.33s) infinite;
    animation-play-state: var(--motion);
  }
}
@keyframes stream {
  to {
    stroke-dashoffset: -100;
  }
}
@keyframes wave {
  from {
    transform: translateY(-12px);
  }
  to {
    transform: translateY(12px);
  }
}
</style>
