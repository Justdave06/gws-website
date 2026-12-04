<script setup lang="ts">
defineProps<{
  title: string
  intro?: string
}>()
</script>

<template>
  <header class="mb-10 text-center">
    <h2 class="mb-3 font-display text-[clamp(1.7rem,3vw,2.1rem)] uppercase tracking-[0.07em] text-ink">
      {{ title }}
    </h2>
    <p v-if="intro" class="mx-auto max-w-[52ch] text-muted">
      {{ intro }}
    </p>
  </header>
</template>
