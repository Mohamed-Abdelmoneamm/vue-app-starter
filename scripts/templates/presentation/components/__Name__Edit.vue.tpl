<script setup lang="ts">
import { onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import __Name__Controller from "../controller/__entity__.controller";
import __Name__Form from "./__Name__Form.vue";
import type __Name__PayloadParam from "../../core/params/__entity__.payload.param";
import { __Name__ID } from "../../core/params/id.__entity__.param";
import RecordState from "@shared/components/RecordState.vue";

const props = defineProps<{ id: number }>();
const router = useRouter();
const controller = new __Name__Controller();
const { itemState, saving, saveFailed } = controller;
const record = new __Name__ID(props.id);
const load = () => controller.fetchOne(record);
onMounted(load);
onUnmounted(() => controller.cancel());

async function save(payload: __Name__PayloadParam) {
  if (await controller.update(record, payload)) await router.push("/portal/__slug__");
}
</script>

<template>
  <__Name__Form v-if="itemState.status==='success'" :initial="itemState.data" :saving="saving"
  :failed="saveFailed" @submit="save" />
  <RecordState v-else :status="itemState.status" back="/portal/__slug__" @retry="load" />
</template>
