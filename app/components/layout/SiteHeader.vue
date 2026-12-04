<script setup lang="ts">
import { site } from '~/data/site'
import type { NavLink } from '~/data/site'

const menuOpen = ref(false)
const scrolled = ref(false)
const navEl = ref<HTMLElement | null>(null)
const menuButton = ref<HTMLElement | null>(null)
const { selectTab } = useActiveTab()

const bookHref = computed(() => site.bookingUrl || '#contact')
const onPhoto = computed(() => !scrolled.value && !menuOpen.value)
// The section tabs take over navigation once scrolled, so the burger goes.
const showMenuButton = computed(() => !scrolled.value || menuOpen.value)

function closeMenu() {
  menuOpen.value = false
}

// Section links switch the SPA tab instead of jumping down the page.
function onSectionClick(item: NavLink, event: MouseEvent) {
  closeMenu()
  if (item.href === '#home') return
  event.preventDefault()
  selectTab(item.href.slice(1), { scroll: true })
}

function onBookClick(event: MouseEvent) {
  closeMenu()
  if (site.bookingUrl) return
  event.preventDefault()
  selectTab('contact', { scroll: true })
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') menuOpen.value = false
}

// Tapping anywhere outside the dropdown (or its burger) closes it.
function onPointerDown(event: PointerEvent) {
  if (!menuOpen.value) return
  const target = event.target as Node | null
  if (navEl.value?.contains(target) || menuButton.value?.contains(target)) return
  menuOpen.value = false
}

function onScroll() {
  scrolled.value = window.scrollY > 40
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
  document.addEventListener('pointerdown', onPointerDown)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
  document.removeEventListener('pointerdown', onPointerDown)
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300"
    :class="onPhoto ? 'border-transparent bg-transparent' : 'border-[#09A7FD] bg-[#09A7FD] shadow-soft'"
  >
    <div class="container-site relative flex min-h-[76px] items-center justify-between gap-3">
      <div class="flex shrink-0 items-center gap-1">
        <button
          v-if="showMenuButton"
          ref="menuButton"
          type="button"
          class="flex size-11 shrink-0 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-lg bg-transparent text-white transition hover:bg-white/15"
          :aria-expanded="menuOpen"
          aria-controls="site-nav"
          :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
          @click="menuOpen = !menuOpen"
        >
          <span
            class="h-0.5 w-6 rounded bg-current transition-transform duration-300 ease-out"
            :class="menuOpen ? 'translate-y-[7px] rotate-45' : ''"
          />
          <span
            class="h-0.5 w-6 rounded bg-current transition-opacity duration-200"
            :class="menuOpen ? 'opacity-0' : 'opacity-100'"
          />
          <span
            class="h-0.5 w-6 rounded bg-current transition-transform duration-300 ease-out"
            :class="menuOpen ? '-translate-y-[7px] -rotate-45' : ''"
          />
        </button>

        <a
          href="#home"
          class="rounded-md px-1.5 py-2 text-[0.9rem] text-white no-underline transition hover:text-white/80 sm:hidden"
          @click="closeMenu"
        >
          Home
        </a>
      </div>

      <a
        href="#home"
        class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 no-underline"
        @click="closeMenu"
      >
        <img
          class="h-8 w-auto sm:h-11"
          :class="onPhoto ? 'drop-shadow-[0_1px_6px_rgba(8,34,47,0.35)]' : ''"
          :src="site.wordmark.src"
          :alt="site.wordmark.alt"
          width="1200"
          height="354"
          fetchpriority="high"
        >
      </a>

      <div class="flex shrink-0 items-center gap-1 sm:gap-3">
        <a
          href="#home"
          class="hidden rounded-md px-2 py-2 text-[0.95rem] text-white no-underline transition hover:text-white/80 sm:block"
          @click="closeMenu"
        >
          Home
        </a>
        <a
          class="inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold text-white no-underline transition sm:px-5 sm:py-2.5"
          :class="onPhoto ? 'bg-[#38B6FF] hover:bg-[#1fa5ee]' : 'bg-ocean hover:bg-ocean-dark'"
          :href="bookHref"
          :target="site.bookingUrl ? '_blank' : undefined"
          :rel="site.bookingUrl ? 'noopener noreferrer' : undefined"
          @click="onBookClick"
        >
          Inquire
        </a>
      </div>
    </div>

    <nav
      id="site-nav"
      ref="navEl"
      :class="menuOpen ? 'flex' : 'hidden'"
      class="absolute left-3 top-full mt-2 w-56 flex-col gap-0.5 rounded-[1.15rem] border border-black/5 bg-white/80 p-1.5 shadow-[0_16px_40px_-8px_rgba(8,27,38,0.35)] backdrop-blur-xl backdrop-saturate-150 sm:left-4"
      aria-label="Main"
    >
      <a
        v-for="item in site.nav"
        :key="item.href"
        :href="item.href"
        class="rounded-[0.7rem] px-3 py-2 text-[0.9rem] font-medium text-ink no-underline transition hover:bg-black/5 active:bg-black/10"
        @click="onSectionClick(item, $event)"
      >
        {{ item.label }}
      </a>
    </nav>
  </header>
</template>
