<script setup lang="ts">
import { onMounted, onUnmounted } from "vue";
import { useI18n } from "vue-i18n";
import Button from "primevue/button";
import ExampleController from "../controller/example.controller";
import { ExampleID } from "../../core/params/id.example.param";
import RecordState from "@shared/components/RecordState.vue";

const props = defineProps<{ id: number }>();
const { t } = useI18n();
const controller = new ExampleController();
const { itemState } = controller;
const load = () => controller.fetchOne(new ExampleID(props.id));
onMounted(load);
onUnmounted(() => controller.cancel());
</script>

<template>
  <section
    v-if="itemState.status === 'success'"
    class="panel mx-auto grid max-w-xl gap-6 p-6 sm:p-9"
  >
    <h1 class="text-2xl font-bold">{{ t("crud.details") }}</h1>
    <dl class="grid grid-cols-[auto_1fr] gap-x-6 gap-y-4 wrap-anywhere">
      <dt class="text-muted">ID</dt>
      <dd>{{ itemState.data.id }}</dd>
      <dt class="text-muted">{{ t("crud.name") }}</dt>
      <dd>{{ itemState.data.name }}</dd>
      <dt class="text-muted">{{ t("crud.email") }}</dt>
      <dd>
        <bdi>{{ itemState.data.email }}</bdi>
      </dd>
      <dt class="text-muted">{{ t("crud.status") }}</dt>
      <dd>{{ t("crud." + itemState.data.status) }}</dd>
    </dl>
    <div class="flex flex-wrap gap-3">
      <Button
        as="router-link"
        :to="'/example/edit/' + id"
        icon="pi pi-pencil"
        :label="t('crud.edit')"
      />
      <Button as="router-link" to="/example" severity="secondary" :label="t('crud.back')" />
    </div>
  </section>
  <RecordState v-else :status="itemState.status" back="/example" @retry="load" />
</template>
