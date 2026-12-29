<script setup lang="ts">
import __Name__Details from "@features/__slug__/presentation/components/__Name__Details.vue";
defineProps<{ id: number }>();
</script>

<template><__Name__Details :key="id" :id="id" /></template>
