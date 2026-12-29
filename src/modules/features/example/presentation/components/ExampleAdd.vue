<script setup lang="ts">
import { useRouter } from "vue-router";
import ExampleController from "../controller/example.controller";
import ExampleForm from "./ExampleForm.vue";
import type ExamplePayloadParam from "../../core/params/example.payload.param";

const router = useRouter();
const controller = new ExampleController();
const { saving, saveFailed } = controller;
async function save(payload: ExamplePayloadParam) {
  if (await controller.create(payload)) await router.push("/portal/employees");
}
</script>

<template>
  <ExampleForm :saving="saving" :failed="saveFailed" @submit="save" />
</template>
