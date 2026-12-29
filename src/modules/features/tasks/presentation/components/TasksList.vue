<script setup lang="ts">
import { onMounted, onUnmounted } from "vue";
import { useI18n } from "vue-i18n";
import Checkbox from "primevue/checkbox";
import Button from "primevue/button";
import TasksController from "../controller/tasks.controller";
import { IndexTasksParam } from "../../core/params/index.tasks.param";
import { useChecklist } from "../checklist.store";

const { t } = useI18n();
const checklist = useChecklist();
const controller = new TasksController();
const { listState } = controller;
const load = () => controller.fetchList(new IndexTasksParam());
onMounted(load);
onUnmounted(() => controller.cancel());
</script>

<template>
  <section class="panel mx-auto max-w-2xl p-6 sm:p-10">
    <h1 class="text-3xl font-bold">{{ t("tasks") }}</h1>
    <p class="mt-3 mb-7 text-muted">{{ t("demo") }}</p>
    <div v-if="listState.status === 'failed'" role="alert">
      <p>{{ t("failed") }}</p>
      <Button class="mt-3" :label="t('load')" @click="load" />
    </div>
    <p v-else-if="listState.status === 'empty'">{{ t("empty") }}</p>
    <template v-else-if="listState.status === 'success'">
      <label
        v-for="item in listState.data"
        :key="item.id"
        class="flex cursor-pointer items-center gap-3 border-t border-line py-4"
      >
        <Checkbox v-model="checklist.done" :value="item.id" />
        <span :class="{ 'line-through text-muted': checklist.done.includes(item.id) }">{{
          t("task." + item.name)
        }}</span>
      </label>
      <div class="mt-4 flex flex-wrap items-center justify-between gap-2">
        <span role="status">{{
          t("progress", {
            done: listState.data.filter((row) => checklist.done.includes(row.id)).length,
            total: listState.data.length,
          })
        }}</span>
        <Button
          text
          :label="t('reset')"
          :disabled="!checklist.done.length"
          @click="checklist.$reset()"
        />
      </div>
    </template>
    <i v-else class="pi pi-spin pi-spinner" role="status" :aria-label="t('load')"></i>
  </section>
</template>
