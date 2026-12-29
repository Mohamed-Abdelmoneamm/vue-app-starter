<script setup lang="ts">
import ExampleEdit from "@features/example/presentation/components/ExampleEdit.vue";
defineProps<{ id: number }>();
</script>

<template>
  <ExampleEdit :key="id" :id="id" />
</template>
