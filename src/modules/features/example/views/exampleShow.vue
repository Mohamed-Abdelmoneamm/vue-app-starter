<script setup lang="ts">
import ExampleDetails from "../presentation/components/ExampleDetails.vue";
defineProps<{ id: number }>();
</script>

<template>
  <ExampleDetails :key="id" :id="id" />
</template>
