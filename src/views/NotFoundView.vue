<template>
  <section class="grid justify-items-center gap-6 py-16">
    <p class="text-sm font-semibold text-accent">404</p>
    <h1 class="text-3xl font-bold">{{ $t("missing") }}</h1>
    <RouterLink class="underline" to="/">{{ $t("home") }}</RouterLink>
  </section>
</template>
