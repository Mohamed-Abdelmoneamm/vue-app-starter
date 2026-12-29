<script setup lang="ts">
import { useRouter } from "vue-router";
import __Name__Controller from "../controller/__entity__.controller";
import __Name__Form from "./__Name__Form.vue";
import type __Name__PayloadParam from "../../core/params/__entity__.payload.param";

const router = useRouter();
const controller = new __Name__Controller();
const { saving, saveFailed } = controller;
async function save(payload: __Name__PayloadParam) {
  if (await controller.create(payload)) await router.push("/portal/__slug__");
}
</script>

<template><__Name__Form :saving="saving" :failed="saveFailed" @submit="save" /></template>
