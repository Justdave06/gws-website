<script setup lang="ts">
import { site } from '~/data/site'

const icons: Record<string, string> = {
  wifi: '<path d="M2 8.5a15 15 0 0 1 20 0"/><path d="M5 12a11 11 0 0 1 14 0"/><path d="M8.5 15.5a6 6 0 0 1 7 0"/><circle cx="12" cy="19" r="1.2"/>',
  pool: '<path d="M2 16q3-3 6 0t6 0t6 0"/><path d="M2 20q3-3 6 0t6 0t6 0"/><path d="M12 4v6"/><path d="M9 6l3-3 3 3"/>',
  dining: '<path d="M6 3v7a2 2 0 0 0 4 0V3"/><path d="M8 10v11"/><path d="M17 3c-1.6 1.6-2.2 3.6-2.2 6 0 2 1 3.2 2.2 3.2V21"/>',
  parking: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9.5 17V8h3.2a2.9 2.9 0 0 1 0 5.8H9.5"/>',
  snowflake: '<path d="M12 2v20"/><path d="M4 6.5l16 11"/><path d="M20 6.5l-16 11"/><path d="m9 4 3 2 3-2"/><path d="m9 20 3-2 3 2"/>',
  beach: '<path d="M12 13v8.5"/><path d="M3.5 13a8.5 8.5 0 0 1 17 0z"/><path d="M4.5 13 19 8"/>',
}
</script>

<template>
  <section id="amenities" class="scroll-mt-[76px] bg-sand py-18">
    <div class="container-site">
      <SectionHeading
        title="Amenities"
        intro="[Add a short intro about your amenities and services.]"
      />

      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="amenity in site.amenities"
          :key="amenity.name"
          class="flex gap-4 rounded-xl border border-line bg-white p-5"
        >
          <span class="grid size-11 shrink-0 place-items-center rounded-xl bg-skyblue-soft text-ocean" aria-hidden="true">
            <svg
              class="size-6 fill-none stroke-current stroke-[1.7] [stroke-linecap:round] [stroke-linejoin:round]"
              viewBox="0 0 24 24"
              v-html="icons[amenity.icon] || icons.beach"
            />
          </span>
          <div>
            <h3 class="mb-0.5 font-display text-lg">{{ amenity.name }}</h3>
            <p class="text-sm text-muted">{{ amenity.description }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
