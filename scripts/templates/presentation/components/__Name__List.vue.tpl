<script setup lang="ts">
import { onUnmounted } from "vue";
import { useI18n } from "vue-i18n";
import Button from "primevue/button";
import __Name__Controller from "../controller/__slug__.controller";
import { Index__Name__Param } from "../../core/params/index.__slug__.param";

const { t } = useI18n();
const controller = new __Name__Controller();
const { listState } = controller;
onUnmounted(() => controller.cancel());
</script>

<template>
  <section class="panel grid gap-5 p-6">
    <h1 class="text-3xl font-bold">__Title__</h1>
    <Button class="justify-self-start" :label="t('load')" :loading="listState.status === 'loading'"
      @click="controller.fetchList(new Index__Name__Param())" />
    <p v-if="listState.status === 'failed'" role="alert">{{ t("failed") }}</p>
    <p v-else-if="listState.status === 'empty'">{{ t("empty") }}</p>
    <ul v-else-if="listState.status === 'success'">
      <li v-for="item in listState.data" :key="item.id">{{ item.name }}</li>
    </ul>
  </section>
</template>
