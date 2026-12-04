<script setup lang="ts">
import { site } from '~/data/site'
</script>

<template>
  <section id="reviews" class="scroll-mt-[76px] py-18">
    <div class="container-site">
      <SectionHeading
        title="Reviews"
        intro="[Add reviews from guests or booking platforms.]"
      />

      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="(review, index) in site.reviews"
          :key="index"
          class="flex flex-col gap-3 rounded-xl border border-line bg-white p-6 shadow-soft"
        >
          <div class="text-lg tracking-[0.15em] text-[#d6e2e9]" :aria-label="`${review.rating} out of 5 stars`">
            <span
              v-for="star in 5"
              :key="star"
              :class="star <= review.rating ? 'text-[#f4a63b]' : ''"
            >★</span>
          </div>
          <p class="flex-1 text-[0.97rem] text-muted">{{ review.text }}</p>
          <footer class="flex flex-col gap-0.5">
            <span class="font-bold">{{ review.name }}</span>
            <span class="text-sm text-muted">{{ review.source }}</span>
          </footer>
        </article>
      </div>
    </div>
  </section>
</template>
