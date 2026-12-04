<script setup lang="ts">
import { site, type Room } from '~/data/site'

const { selectTab } = useActiveTab()
const bookHref = computed(() => site.bookingUrl || '#contact')
const openRoom = ref<Room | null>(null)
const activePhoto = ref(0)

const cardPhotos = (room: Room) =>
  room.image
    ? [{ src: room.image, alt: `${room.name} exterior` }, ...room.gallery]
    : room.gallery

const photos = computed(() => (openRoom.value ? cardPhotos(openRoom.value) : []))

// The details photos play on their own until the guest picks a photo.
const autoPlay = ref(true)

const hasDetails = (room: Room) => room.inclusions.length > 0 || room.gallery.length > 0

function open(room: Room) {
  if (!hasDetails(room)) return
  activePhoto.value = 0
  autoPlay.value = true
  openRoom.value = room
  startSlideshow()
}

function close() {
  openRoom.value = null
  clearInterval(slideshow)
}

function onBookClick(event: MouseEvent) {
  if (site.bookingUrl) return
  event.preventDefault()
  close()
  selectTab('contact', { scroll: true })
}

function step(delta: number) {
  const count = photos.value.length
  if (count < 2) return
  autoPlay.value = false
  activePhoto.value = (activePhoto.value + delta + count) % count
}

function onKeydown(event: KeyboardEvent) {
  if (!openRoom.value) return
  if (event.key === 'Escape') close()
  if (event.key === 'ArrowRight') step(1)
  if (event.key === 'ArrowLeft') step(-1)
}

let slideshow: ReturnType<typeof setInterval> | undefined

function startSlideshow() {
  clearInterval(slideshow)
  slideshow = setInterval(() => {
    if (!autoPlay.value) return
    const count = photos.value.length
    if (count > 1) activePhoto.value = (activePhoto.value + 1) % count
  }, 4000)
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  clearInterval(slideshow)
})

watch(openRoom, (room) => {
  document.body.style.overflow = room ? 'hidden' : ''
})

onBeforeUnmount(() => {
  document.body.style.overflow = ''
})
</script>

<template>
  <section id="rooms" class="scroll-mt-[76px] py-18">
    <div class="container-site">
      <SectionHeading title="Our Rooms" />

      <div class="mx-auto grid max-w-[1120px] gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="(room, index) in site.rooms"
          :key="index"
          class="group flex flex-col overflow-hidden rounded-xl border border-line bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-card motion-reduce:transform-none"
          :class="{ 'cursor-pointer': hasDetails(room) }"
          @click="open(room)"
        >
          <div
            class="relative grid aspect-[4/5] place-items-center overflow-hidden"
            :class="room.image ? '' : 'bg-gradient-to-br from-[#cdeafa] via-[#8fd3ef] to-[#56b9df]'"
            role="img"
            :aria-label="room.image ? undefined : `${room.name} photo placeholder`"
          >
            <img
              v-if="room.image"
              class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              :src="room.image"
              :alt="`${room.name} room photo`"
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
          </div>

          <div class="flex flex-1 flex-col p-5">
            <div class="mb-2 flex items-baseline justify-between gap-3">
              <h3 class="font-display text-xl">{{ room.name }}</h3>
              <p class="whitespace-nowrap text-sm font-bold text-ocean">{{ room.price }}</p>
            </div>
            <div v-if="hasDetails(room)" class="mb-4 grid grid-cols-2 gap-2">
              <button
                class="grid place-items-center rounded-full bg-[#38B6FF] py-2.5 font-display text-lg text-white transition hover:bg-[#2aa4e8]"
                type="button"
                @click.stop="open(room)"
              >
                View details
              </button>
              <a
                class="grid place-items-center rounded-full border-2 border-[#38B6FF] py-2 text-center font-display text-lg text-[#0d8fc9] no-underline transition hover:bg-[#38B6FF] hover:text-white"
                :href="bookHref"
                :target="site.bookingUrl ? '_blank' : undefined"
                :rel="site.bookingUrl ? 'noopener noreferrer' : undefined"
                @click.stop="onBookClick"
              >
                Inquire
              </a>
            </div>
            <p v-else class="mb-3 text-[0.96rem] text-muted">{{ room.description }}</p>
            <ul v-if="!hasDetails(room)" class="flex flex-wrap gap-1.5">
              <li
                v-for="(feature, i) in room.features"
                :key="i"
                class="rounded-full bg-skyblue-soft px-2.5 py-1 text-xs font-semibold text-ocean"
              >
                {{ feature }}
              </li>
            </ul>

          </div>
        </article>
      </div>
    </div>

    <Teleport to="body">
      <div
        v-if="openRoom"
        class="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#081b26]/90 p-4 sm:p-6"
        role="dialog"
        aria-modal="true"
        :aria-label="`${openRoom.name} details`"
        @click.self="close"
      >
        <div
          class="relative w-full max-w-5xl"
        >
          <button
            class="absolute right-3 top-3 z-20 grid size-10 place-items-center rounded-full bg-[#081b26]/55 text-white transition hover:bg-[#081b26]/80"
            type="button"
            aria-label="Close room details"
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

          <div
            class="scroll-slim max-h-[90vh] w-full overflow-y-auto overscroll-contain rounded-2xl bg-white shadow-card lg:max-h-[88vh] lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]"
          >

          <div class="relative flex flex-col bg-skyblue-soft lg:sticky lg:top-0 lg:h-[88vh] lg:self-start">
            <div v-if="photos.length" class="relative flex lg:min-h-0 lg:flex-1">
              <img
                class="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
                :src="photos[activePhoto].src"
                :alt="photos[activePhoto].alt"
              >

              <div
                v-if="photos.length > 1"
                class="pointer-events-none absolute inset-x-2 top-1/2 flex -translate-y-1/2 justify-between"
              >
                <button
                  class="pointer-events-auto grid size-9 place-items-center rounded-full bg-[#081b26]/35 text-white backdrop-blur-sm transition hover:bg-[#081b26]/55 active:scale-95"
                  type="button"
                  aria-label="Previous photo"
                  @click.stop="step(-1)"
                >
                  <svg
                    class="size-4 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button
                  class="pointer-events-auto grid size-9 place-items-center rounded-full bg-[#081b26]/35 text-white backdrop-blur-sm transition hover:bg-[#081b26]/55 active:scale-95"
                  type="button"
                  aria-label="Next photo"
                  @click.stop="step(1)"
                >
                  <svg
                    class="size-4 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>

          </div>

          <div class="p-5 sm:p-7">
            <p class="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-ocean">
              Room details
            </p>
            <div class="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h3 class="font-display text-2xl sm:text-3xl">{{ openRoom.name }}</h3>
              <p class="text-sm font-bold text-ocean">{{ openRoom.price }}</p>
            </div>

            <p v-if="openRoom.summary" class="mb-4 text-[0.96rem] leading-relaxed text-muted">
              {{ openRoom.summary }}
            </p>

            <div v-if="openRoom.inclusions.length" class="mt-2">
              <h4 class="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-ocean">
                What's included
              </h4>
              <ul class="grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
                <li
                  v-for="(inclusion, i) in openRoom.inclusions"
                  :key="i"
                  class="flex gap-2 text-[0.92rem] leading-snug text-ink"
                >
                  <span class="mt-[0.35rem] size-1.5 shrink-0 rounded-full bg-[#38B6FF]" aria-hidden="true" />
                  <span>{{ inclusion }}</span>
                </li>
              </ul>
            </div>

            <div v-if="openRoom.freebies.length" class="mt-6 border-t border-line pt-5">
              <h4 class="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-ocean">
                Water Activities
                <span class="rounded-full bg-coral/15 px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wide text-coral">
                  Free
                </span>
              </h4>
              <ul class="grid gap-3 sm:grid-cols-2">
                <li
                  v-for="(freebie, i) in openRoom.freebies"
                  :key="i"
                  class="overflow-hidden rounded-lg border border-line"
                >
                  <img
                    class="aspect-[4/3] w-full object-cover"
                    :src="freebie.src"
                    :alt="freebie.alt"
                    decoding="async"
                  >
                  <div class="p-3">
                    <p class="text-sm font-bold text-ink">{{ freebie.name }}</p>
                    <p class="mt-1 text-xs leading-relaxed text-muted">{{ freebie.description }}</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          </div>
        </div>
      </div>
    </Teleport>
  </section>
</template>
