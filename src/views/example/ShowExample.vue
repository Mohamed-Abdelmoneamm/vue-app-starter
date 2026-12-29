<script setup lang="ts">
import ExampleDetails from "@features/example/presentation/components/ExampleDetails.vue";
defineProps<{ id: number }>();
</script>

<template>
  <ExampleDetails :key="id" :id="id" />
</template>
