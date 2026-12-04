<script setup lang="ts">
import { site } from '~/data/site'

const active = ref<number | null>(null)

const realImages = computed(() =>
  site.gallery
    .map((image, index) => ({ image, index }))
    .filter((entry) => entry.image.src),
)

function open(index: number) {
  active.value = index
}

function close() {
  active.value = null
}

function step(delta: number) {
  const count = realImages.value.length
  if (!count || active.value === null) return
  active.value = (active.value + delta + count) % count
}

function onKeydown(event: KeyboardEvent) {
  if (active.value === null) return
  if (event.key === 'Escape') close()
  if (event.key === 'ArrowRight') step(1)
  if (event.key === 'ArrowLeft') step(-1)
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))

const activeImage = computed(() =>
  active.value === null ? null : site.gallery[active.value],
)
</script>

<template>
  <section id="gallery" class="scroll-mt-[76px] py-18">
    <div class="container-site">
      <SectionHeading
        title="Gallery"
        intro="[Add photos of the resort, rooms, and beachfront.]"
      />

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <figure
          v-for="(item, index) in site.gallery"
          :key="index"
          class="m-0 grid aspect-[4/3] place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-[#cdeafa] to-[#7fcdec]"
          :class="{ 'cursor-zoom-in': item.src }"
          @click="item.src && open(index)"
        >
          <img
            v-if="item.src"
            class="h-full w-full object-cover"
            :src="item.src"
            :alt="item.alt"
            decoding="async"
            width="800"
            height="600"
          >
          <span
            v-else
            class="rounded-full bg-white/70 px-3 py-1 text-sm font-semibold text-ocean-dark"
          >
            Photo placeholder
          </span>
        </figure>
      </div>
    </div>

    <Teleport to="body">
      <div
        v-if="activeImage"
        class="fixed inset-0 z-[100] flex items-center justify-center gap-2 bg-[#081b26]/90 p-4 sm:gap-3 sm:p-5"
        role="dialog"
        aria-modal="true"
        :aria-label="activeImage.alt"
        @click.self="close"
      >
        <button
          class="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/30"
          type="button"
          aria-label="Close"
          @click="close"
        >
          <svg
            class="size-5 fill-none stroke-current stroke-2 [stroke-linecap:round]"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>

        <button
          class="grid size-9 shrink-0 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/30 sm:size-11"
          type="button"
          aria-label="Previous photo"
          @click="step(-1)"
        >
          <svg
            class="size-5 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="m15 5-7 7 7 7" />
          </svg>
        </button>

        <img class="max-h-[85vh] max-w-full rounded-lg" :src="activeImage.src" :alt="activeImage.alt">

        <button
          class="grid size-9 shrink-0 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/30 sm:size-11"
          type="button"
          aria-label="Next photo"
          @click="step(1)"
        >
          <svg
            class="size-5 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="m9 5 7 7-7 7" />
          </svg>
        </button>
      </div>
    </Teleport>
  </section>
</template>
