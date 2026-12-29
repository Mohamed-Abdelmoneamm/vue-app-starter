<script setup lang="ts">
import { onMounted, onUnmounted, reactive, shallowRef } from "vue";
import { useI18n } from "vue-i18n";
import Button from "primevue/button";
import Dialog from "primevue/dialog";
import InputText from "primevue/inputtext";
import RecordState from "@shared/components/RecordState.vue";
import ExampleController from "../controller/example.controller";
import type ExampleModel from "../../core/models/example.model";
import { ExampleStatus } from "../../core/enums/example.enum";
import { ExampleID } from "../../core/params/id.example.param";
import { IndexExampleParam, type ExampleFilters } from "../../core/params/index.example.param";

const { t } = useI18n();
const controller = new ExampleController();
const { listState, saving, saveFailed } = controller;
const removing = shallowRef<ExampleModel>();
const filters = reactive<ExampleFilters>({ search: "", status: "", page: 1, per_page: 5 });
const draft = reactive({ search: "", status: "" as ExampleFilters["status"] });

async function load(page = filters.page) {
  filters.page = page;
  await controller.fetchList(new IndexExampleParam(filters));
}
function search() {
  Object.assign(filters, draft);
  return load(1);
}
async function confirmDelete() {
  if (!removing.value || !(await controller.delete(new ExampleID(removing.value.id)))) return;
  removing.value = undefined;
  const last = listState.value.status === "success" && listState.value.data.length === 1;
  await load(last ? Math.max(1, filters.page - 1) : filters.page);
}
onMounted(() => load());
onUnmounted(() => controller.cancel());
</script>

<template>
  <section class="panel p-5 sm:p-8">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <h1 class="text-3xl font-bold">{{ t("example") }}</h1>
      <Button as="router-link" to="/example/add" icon="pi pi-plus" :label="t('crud.add')" />
    </div>
    <p class="mt-2 text-sm text-muted">{{ t("crud.local") }}</p>
    <form class="my-6 flex flex-wrap gap-3" @submit.prevent="search">
      <InputText
        v-model="draft.search"
        type="search"
        class="min-w-0 flex-auto"
        :aria-label="t('crud.search')"
        :placeholder="t('crud.placeholder')"
      />
      <select v-model="draft.status" class="crud-select" :aria-label="t('crud.status')">
        <option value="">{{ t("crud.all") }}</option>
        <option v-for="status in ExampleStatus" :key="status" :value="status">
          {{ t("crud." + status) }}
        </option>
      </select>
      <Button type="submit" icon="pi pi-search" severity="secondary" :label="t('crud.search')" />
    </form>
    <template v-if="listState.status === 'success'">
      <table class="crud-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>{{ t("crud.name") }}</th>
            <th>{{ t("crud.email") }}</th>
            <th>{{ t("crud.status") }}</th>
            <th>{{ t("crud.actions") }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in listState.data" :key="item.id">
            <td class="text-muted">#{{ item.id }}</td>
            <td class="font-semibold">{{ item.name }}</td>
            <td class="text-muted">
              <bdi>{{ item.email }}</bdi>
            </td>
            <td>
              <span class="crud-status" :class="{ active: item.status === ExampleStatus.Active }">{{
                t("crud." + item.status)
              }}</span>
            </td>
            <td>
              <div class="flex gap-1">
                <Button
                  as="router-link"
                  :to="'/example/show/' + item.id"
                  icon="pi pi-eye"
                  text
                  :aria-label="t('crud.details') + ' ' + item.name"
                  :title="t('crud.details')"
                />
                <Button
                  as="router-link"
                  :to="'/example/edit/' + item.id"
                  icon="pi pi-pencil"
                  text
                  :aria-label="t('crud.edit') + ' ' + item.name"
                  :title="t('crud.edit')"
                />
                <Button
                  icon="pi pi-trash"
                  severity="danger"
                  text
                  :aria-label="t('crud.delete') + ' ' + item.name"
                  :title="t('crud.delete')"
                  @click="
                    saveFailed = false;
                    removing = item;
                  "
                />
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <div class="mt-5 flex flex-wrap items-center justify-between gap-3">
        <span role="status" class="text-sm text-muted">{{
          t("crud.count", { total: controller.total })
        }}</span>
        <div v-if="controller.total > filters.per_page" class="flex items-center gap-3">
          <Button
            severity="secondary"
            size="small"
            :label="t('crud.previous')"
            :disabled="filters.page === 1"
            @click="load(filters.page - 1)"
          />
          <span>{{ filters.page }}</span>
          <Button
            severity="secondary"
            size="small"
            :label="t('crud.next')"
            :disabled="filters.page * filters.per_page >= controller.total"
            @click="load(filters.page + 1)"
          />
        </div>
      </div>
    </template>
    <RecordState v-else :status="listState.status" @retry="load()" />
    <Dialog
      :visible="!!removing"
      :closable="!saving"
      :close-on-escape="!saving"
      modal
      :header="t('crud.delete')"
      class="w-[min(420px,92vw)]"
      @update:visible="removing = undefined"
    >
      <p class="wrap-anywhere">{{ t("crud.confirm", { name: removing?.name }) }}</p>
      <p v-if="saveFailed" role="alert">{{ t("crud.failed") }}</p>
      <template #footer>
        <Button
          severity="secondary"
          :label="t('crud.cancel')"
          :disabled="saving"
          @click="removing = undefined"
        />
        <Button
          severity="danger"
          :label="t('crud.delete')"
          :loading="saving"
          @click="confirmDelete"
        />
      </template>
    </Dialog>
  </section>
</template>
