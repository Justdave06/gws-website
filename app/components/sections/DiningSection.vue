<script setup lang="ts">
import { site } from '~/data/site'
</script>

<template>
  <section id="dining" class="scroll-mt-[76px] py-18">
    <div class="container-site">
      <SectionHeading
        title="Dining"
        intro="[Add a short intro about dining at the resort.]"
      />

      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="(venue, index) in site.dining"
          :key="index"
          class="rounded-xl border border-line bg-white p-6 shadow-soft"
        >
          <h3 class="mb-2 font-display text-xl">{{ venue.name }}</h3>
          <p class="mb-3 text-[0.96rem] text-muted">{{ venue.description }}</p>
          <p class="text-sm font-semibold text-ocean">{{ venue.hours }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
