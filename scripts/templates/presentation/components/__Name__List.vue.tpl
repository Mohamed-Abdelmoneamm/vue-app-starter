<script setup lang="ts">
import { onMounted, onUnmounted, reactive, shallowRef } from "vue";
import { useI18n } from "vue-i18n";
import Button from "primevue/button";
import Dialog from "primevue/dialog";
import InputText from "primevue/inputtext";
import RecordState from "@shared/components/RecordState.vue";
import __Name__Controller from "../controller/__entity__.controller";
import type __Name__Model from "../../core/models/__entity__.model";
import { __Name__Status } from "../../core/enums/__entity__.enum";
import { __Name__ID } from "../../core/params/id.__entity__.param";
import { Index__Name__Param, type __Name__Filters } from "../../core/params/index.__entity__.param";

const { t } = useI18n();
const controller = new __Name__Controller();
const { listState, saving, saveFailed } = controller;
const removing = shallowRef<__Name__Model>();
const filters = reactive<__Name__Filters>({ search: "", status: "", page: 1, per_page: 5 });
const draft = reactive({ search: "", status: "" as __Name__Filters["status"] });

async function load(page = filters.page) {
  filters.page = page;
  await controller.fetchList(new Index__Name__Param(filters));
}
function search() {
  Object.assign(filters, draft);
  return load(1);
}
async function confirmDelete() {
  if (!removing.value || !(await controller.delete(new __Name__ID(removing.value.id)))) return;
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
      <h1 class="page-title">__Heading__</h1>
      <Button as="router-link" :to="{ name: 'portal-__slug__-add' }" icon="pi pi-plus" :label="t('crud.add')" />
    </div>
    __localNotice__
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
        <option v-for="status in __Name__Status" :key="status" :value="status">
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
              <span
                class="crud-status"
                :class="{ active: item.status === __Name__Status.Active }"
                >{{ t("crud." + item.status) }}</span
              >
            </td>
            <td>
              <div class="flex gap-1">
                <Button
                  as="router-link"
                  :to="{ name: 'portal-__slug__-show', params: { id: item.id } }"
                  icon="pi pi-eye"
                  text
                  :aria-label="t('crud.details') + ' ' + item.name"
                  :title="t('crud.details')"
                />
                <Button
                  as="router-link"
                  :to="{ name: 'portal-__slug__-edit', params: { id: item.id } }"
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
