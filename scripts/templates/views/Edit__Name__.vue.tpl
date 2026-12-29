<script setup lang="ts">
import __Name__Edit from "@features/__slug__/presentation/components/__Name__Edit.vue";
defineProps<{ id: number }>();
</script>

<template><__Name__Edit :key="id" :id="id" /></template>
