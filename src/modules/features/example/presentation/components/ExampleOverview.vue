<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
import { useI18n } from "vue-i18n";
import IndexParams from "@base/Core/Params/indexParams";
import RecordState from "@shared/components/RecordState.vue";
import { employeeStats } from "../../core/employeeStats";
import { ExampleStatus } from "../../core/enums/example.enum";
import ExampleController from "../controller/example.controller";
import EmployeeTrend from "./EmployeeTrend.vue";

const { t, locale } = useI18n();
const controller = new ExampleController();
const { listState } = controller;
const period = ref(6);
// The demo data lives in this browser. Include every page in the summary.
function load() {
  return controller.fetchList(new IndexParams("", 1, Number.MAX_SAFE_INTEGER));
}
onMounted(load);
onUnmounted(() => controller.cancel());

const stats = computed(() =>
  employeeStats(listState.value.status === "success" ? listState.value.data : [], period.value),
);
const share = computed(() => (stats.value.total ? stats.value.active / stats.value.total : 0));
const percent = computed(() =>
  new Intl.NumberFormat(locale.value, { style: "percent" }).format(share.value),
);
const statuses = [
  { label: "crud.active", icon: "pi pi-check-circle", status: ExampleStatus.Active },
  { label: "crud.inactive", icon: "pi pi-pause-circle", status: ExampleStatus.Inactive },
];
const cards = [{ label: "portal.records", icon: "pi pi-users", status: undefined }, ...statuses];
</script>

<template>
  <template v-if="listState.status === 'success' || listState.status === 'empty'">
    <div class="grid gap-3 sm:grid-cols-3 sm:gap-5">
      <RouterLink
        v-for="card in cards"
        :key="card.label"
        :to="{ name: 'portal-employees', query: { status: card.status } }"
        class="panel stat"
        :class="card.status"
      >
        <i class="badge" :class="card.icon" aria-hidden="true"></i>
        <span class="text-sm font-medium text-muted">{{ t(card.label) }}</span>
        <strong>{{ stats[card.status ?? "total"] }}</strong>
        <i class="pi pi-arrow-up-right text-muted rtl:-scale-x-100" aria-hidden="true"></i>
      </RouterLink>
    </div>
    <div class="charts">
      <section class="panel">
        <header class="flex flex-wrap items-center justify-between gap-3">
          <h2 class="section-title">{{ t("portal.added") }}</h2>
          <select v-model="period" class="crud-select text-sm" :aria-label="t('portal.period')">
            <option v-for="count in [3, 6, 12]" :key="count" :value="count">
              {{ count === 12 ? t("portal.yearRange") : t("portal.monthRange", { count }) }}
            </option>
          </select>
        </header>
        <EmployeeTrend :key="period" :months="stats.months" />
        <p v-if="stats.undated" class="mt-4 text-sm text-muted">{{ t("portal.noDates") }}</p>
      </section>
      <section class="panel">
        <h2 class="section-title">{{ t("portal.employeeStatus") }}</h2>
        <div class="status-ring">
          <svg viewBox="0 0 120 120" aria-hidden="true" stroke-width="11" fill="none">
            <circle
              cx="60"
              cy="60"
              r="53"
              :stroke="stats.total ? 'var(--inactive)' : 'var(--line)'"
            />
            <circle
              cx="60"
              cy="60"
              r="53"
              stroke="var(--active)"
              pathLength="100"
              stroke-dasharray="100"
              :stroke-dashoffset="100 * (1 - share)"
              transform="rotate(-90 60 60)"
            />
          </svg>
          <strong>{{ stats.total ? percent : "—" }}</strong>
          <span class="text-sm text-muted">{{ t("portal.activeRate") }}</span>
        </div>
        <RouterLink
          v-for="item in statuses"
          :key="item.status"
          :to="{ name: 'portal-employees', query: { status: item.status } }"
          class="legend"
          :class="item.status"
        >
          <span>{{ t(item.label) }}</span>
          <strong>{{ stats[item.status] }}</strong>
        </RouterLink>
      </section>
    </div>
  </template>
  <RecordState v-else :status="listState.status" @retry="load" />
</template>

<style scoped lang="scss">
.stat,
.charts {
  --active: var(--vue-green);
  --inactive: #87a9e9;
}
.active {
  --color: var(--active);
}
.inactive {
  --color: var(--inactive);
}
.stat {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  column-gap: 1rem;
  padding: clamp(1rem, 1.7vw, 1.5rem);
  .badge {
    grid-row: span 2;
    display: grid;
    place-items: center;
    width: 46px;
    height: 46px;
    border-radius: 13px;
    color: color-mix(in srgb, var(--color, #aa94ef) 72%, var(--ink));
    background: color-mix(in srgb, var(--color, #aa94ef) 15%, transparent);
    font-size: 1.25rem;
  }
  strong {
    font-size: 1.85rem;
    line-height: 1.25;
  }
  i:last-child {
    grid-area: 1 / 3;
    font-size: 0.8rem;
  }
  &:hover {
    border-color: var(--accent);
  }
  @media (max-width: 760px) {
    column-gap: 0.6rem;
    .badge {
      width: 34px;
      height: 34px;
      font-size: 1rem;
    }
  }
  @media (max-width: 639px) {
    display: flex;
    padding-block: 0.75rem;
    strong {
      margin-inline-start: auto;
      font-size: 1.35rem;
    }
  }
}
.charts {
  display: grid;
  gap: 1.25rem;
  grid-template-columns: minmax(0, 1.85fr) minmax(260px, 1fr);
  select {
    min-width: 9.5rem;
  }
  section {
    padding: clamp(1rem, 2vw, 1.75rem);
  }
  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
  }
}
.status-ring {
  width: 11rem;
  aspect-ratio: 1;
  position: relative;
  margin: 1.75rem auto;
  display: grid;
  place-content: center;
  text-align: center;
  strong {
    font-size: 2rem;
    line-height: 1.3;
  }
  svg {
    position: absolute;
    inset: 0;
  }
}
.legend {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 0.9rem;
  padding-block: 0.55rem;
  &:before {
    content: "";
    width: 0.7rem;
    height: 0.7rem;
    border-radius: 50%;
    background: var(--color);
  }
  strong {
    margin-inline-start: auto;
  }
  &:hover {
    color: var(--accent);
  }
}
@media (prefers-reduced-motion: no-preference) {
  .stat {
    transition:
      transform 0.22s var(--ease-out),
      border-color 0.22s;
    &:hover {
      transform: translateY(-3px);
    }
  }
  .status-ring circle:last-child {
    animation: fill-ring 0.85s var(--ease-out);
  }
}
@keyframes fill-ring {
  from {
    stroke-dashoffset: 100;
  }
}
</style>
