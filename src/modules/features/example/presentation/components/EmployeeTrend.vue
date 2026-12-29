<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const props = defineProps<{ months: { date: Date; count: number }[] }>();
const { t, locale } = useI18n();
const peak = computed(() => Math.max(...props.months.map((m) => m.count)));
const divisions = computed(() => (peak.value < 4 ? 3 : 4));
const step = computed(() => Math.max(1, Math.ceil(peak.value / divisions.value)));
const points = computed(() => {
  const short = new Intl.DateTimeFormat(locale.value, { month: "short" });
  const full = new Intl.DateTimeFormat(locale.value, { month: "long", year: "numeric" });
  return props.months.map(({ date, count }, index) => ({
    x: (index / (props.months.length - 1)) * 100,
    y: 100 - (count / (divisions.value * step.value)) * 100,
    month: short.format(date),
    label: full.format(date),
    count,
  }));
});
const curve = computed(() =>
  points.value
    .map(({ x, y }, i, all) => {
      const previous = all[i - 1];
      if (!previous) return "M 0 " + y;
      const middle = (previous.x + x) / 2;
      return `C ${middle} ${previous.y} ${middle} ${y} ${x} ${y}`;
    })
    .join(" "),
);
</script>

<template>
  <figure dir="ltr" :aria-label="t('portal.added')">
    <div class="plot" :class="{ year: months.length === 12 }">
      <div
        v-for="(_, tick) in divisions + 1"
        :key="tick"
        class="grid-line"
        aria-hidden="true"
        :style="{ bottom: (tick / divisions) * 100 + '%' }"
      >
        <span>{{ tick * step }}</span>
      </div>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="area" x2="0" y2="1">
            <stop stop-color="var(--vue-green)" stop-opacity=".35" />
            <stop offset="1" stop-color="var(--vue-green)" stop-opacity=".02" />
          </linearGradient>
        </defs>
        <path :d="curve + ' L 100 100 H 0 Z'" fill="url(#area)" />
        <path
          :d="curve"
          fill="none"
          stroke="var(--accent)"
          stroke-width="3"
          vector-effect="non-scaling-stroke"
        />
      </svg>
      <ol>
        <li
          v-for="point in points"
          :key="point.label"
          :style="{ left: point.x + '%', '--height': point.y + '%' }"
        >
          <span class="month" aria-hidden="true">{{ point.month }}</span>
          <span class="dot" tabindex="0" role="img" :aria-label="point.label + ' · ' + point.count">
            <span class="tip" dir="auto">{{ point.label }} · {{ point.count }}</span>
          </span>
        </li>
      </ol>
    </div>
  </figure>
</template>

<style scoped lang="scss">
figure {
  container-type: inline-size;
}
.plot {
  position: relative;
  height: 12.5rem;
  margin: 3.5rem 1.35rem 2.5rem 2.25rem;
  color: var(--muted);
  font-size: 0.8rem;
  font-variant-numeric: tabular-nums;
}
.grid-line,
svg {
  position: absolute;
  width: 100%;
}
.grid-line {
  border-top: 1px dashed var(--line);
  span {
    position: absolute;
    right: calc(100% + 0.75rem);
    transform: translateY(-50%);
  }
}
svg {
  height: 100%;
  overflow: visible;
}
ol {
  position: absolute;
  inset: 0;
}
li {
  position: absolute;
  height: 100%;
  display: grid;
  justify-items: center;
}
.month {
  position: absolute;
  top: calc(100% + 1rem);
}
.dot {
  position: absolute;
  top: var(--height);
  transform: translateY(-50%);
  display: grid;
  place-items: center;
  height: 1.5rem;
  width: 1.5rem;
  border-radius: 50%;
  cursor: help;
  &::before {
    content: "";
    width: 11px;
    height: 11px;
    border: 2.5px solid var(--accent);
    border-radius: 50%;
    background: var(--surface);
  }
  &:hover,
  &:focus {
    z-index: 1;
    &::before {
      background: var(--accent);
    }
    .tip {
      visibility: visible;
    }
  }
}
.tip {
  position: absolute;
  bottom: 100%;
  visibility: hidden;
  width: max-content;
  padding: 0.42rem 0.75rem;
  border: 1px solid var(--line);
  color: var(--ink);
  font-weight: 600;
  background: var(--bg);
  border-radius: var(--radius);
  pointer-events: none;
}
li:first-child .tip,
.year li:nth-child(2) .tip {
  left: 0;
}
li:last-child .tip,
.year li:nth-last-child(2) .tip {
  right: 0;
}
@container (max-width: 36rem) {
  .year li:nth-child(even) .month {
    display: none;
  }
}
@container (max-width: 19rem) {
  .month {
    font-size: 0.67rem;
  }
  .plot {
    margin-inline: 1.5rem 0.9rem;
  }
  .year li:nth-child(3) .tip,
  li:nth-child(2) .tip {
    left: 0;
  }
  .year li:nth-last-child(3) .tip,
  li:nth-last-child(2) .tip {
    right: 0;
  }
}
@media (prefers-reduced-motion: no-preference) {
  svg,
  ol {
    animation: reveal 0.8s var(--ease-out);
  }
}
@keyframes reveal {
  from {
    clip-path: inset(-2rem 100% -3rem -2rem);
  }
  to {
    clip-path: inset(-2rem -2rem -3rem -2rem);
  }
}
</style>
