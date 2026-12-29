<script setup lang="ts">
import { onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import ExampleController from "../controller/example.controller";
import ExampleForm from "./ExampleForm.vue";
import type ExamplePayloadParam from "../../core/params/example.payload.param";
import { ExampleID } from "../../core/params/id.example.param";
import RecordState from "@shared/components/RecordState.vue";

const props = defineProps<{ id: number }>();
const router = useRouter();
const controller = new ExampleController();
const { itemState, saving, saveFailed } = controller;
const record = new ExampleID(props.id);
const load = () => controller.fetchOne(record);
onMounted(load);
onUnmounted(() => controller.cancel());

async function save(payload: ExamplePayloadParam) {
  if (await controller.update(record, payload)) await router.push("/portal/employees");
}
</script>

<template>
  <ExampleForm
    v-if="itemState.status === 'success'"
    :initial="itemState.data"
    :saving="saving"
    :failed="saveFailed"
    @submit="save"
  />
  <RecordState v-else :status="itemState.status" back="/portal/employees" @retry="load" />
</template>
