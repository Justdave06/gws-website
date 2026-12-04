<script setup lang="ts">
import { site } from '~/data/site'

const mapsUrl = computed(() => {
  if (!site.address) return ''
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`
})
</script>

<template>
  <section id="map" class="scroll-mt-[76px] bg-sand py-18">
    <div class="container-site">
      <SectionHeading
        title="Location"
        intro="[Add directions or travel notes for guests.]"
      />

      <div class="grid gap-6 lg:grid-cols-[1fr_1.6fr]">
        <div class="flex flex-col items-start gap-2 rounded-xl border border-line bg-white p-7">
          <h3 class="font-display text-xl">{{ site.name }}</h3>
          <p class="text-muted">{{ site.address }}</p>
          <ul class="mb-3 text-muted">
            <li v-for="phone in site.phones" :key="phone">{{ phone }}</li>
          </ul>
          <a
            v-if="mapsUrl"
            class="inline-flex items-center justify-center rounded-full bg-ocean px-5 py-2.5 text-sm font-semibold text-white no-underline transition hover:bg-ocean-dark"
            :href="mapsUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open in Google Maps
          </a>
        </div>

        <div class="min-h-80 overflow-hidden rounded-xl border border-line bg-white">
          <iframe
            v-if="site.mapEmbedUrl"
            class="h-full min-h-80 w-full border-0"
            :src="site.mapEmbedUrl"
            title="Map showing the location of Glan Whitesand Beach Resort"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            allowfullscreen
          />
          <div
            v-else
            class="grid min-h-80 place-content-center gap-2 bg-[repeating-linear-gradient(45deg,#e9f6fc,#e9f6fc_14px,#ffffff_14px,#ffffff_28px)] p-6 text-center"
          >
            <p class="font-display text-lg text-ink">Map placeholder</p>
            <p class="max-w-[34ch] text-sm text-muted">
              Add a Google Maps embed URL as <code class="rounded border border-line bg-white/85 px-1.5 py-0.5">mapEmbedUrl</code>
              in <code class="rounded border border-line bg-white/85 px-1.5 py-0.5">app/data/site.ts</code> to show the map here.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
