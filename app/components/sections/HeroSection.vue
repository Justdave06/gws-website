<script setup lang="ts">
import { site } from '~/data/site'

const slides = site.heroSlides
const active = ref(0)

const SLIDE_DURATION = 6000

let timer: ReturnType<typeof setInterval> | undefined

function advance() {
  active.value = (active.value + 1) % slides.length
}

onMounted(() => {
  if (slides.length < 2) return
  timer = setInterval(advance, SLIDE_DURATION)
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <section id="home" class="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden bg-[#38B6FF]">
    <div class="absolute inset-0">
      <div
        v-for="(slide, index) in slides"
        :key="slide.src"
        class="absolute inset-0 transition-opacity duration-[1600ms] ease-in-out"
        :class="index === active ? 'opacity-100' : 'opacity-0'"
        :aria-hidden="index !== active"
      >
        <img
          class="h-full w-full"
          :class="slide.contain ? 'object-contain' : 'object-cover'"
          :src="slide.src"
          :alt="slide.alt"
          :loading="index === 0 ? 'eager' : 'lazy'"
          :fetchpriority="index === 0 ? 'high' : 'auto'"
          decoding="async"
        >
      </div>
    </div>

    <div
      class="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#08222f]/30 to-transparent"
      aria-hidden="true"
    />
  </section>
</template>
