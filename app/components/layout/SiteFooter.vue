<script setup lang="ts">
import { site } from '~/data/site'
import type { NavLink } from '~/data/site'

const year = new Date().getFullYear()
const { selectTab } = useActiveTab()

function onSectionClick(item: NavLink, event: MouseEvent) {
  if (item.href === '#home') return
  event.preventDefault()
  selectTab(item.href.slice(1), { scroll: true })
}

function telHref(phone: string) {
  const digits = phone.replace(/\D/g, '')
  return `tel:+${digits.startsWith('0') ? `63${digits.slice(1)}` : digits}`
}
</script>

<template>
  <footer class="bg-ink pb-6 pt-13 text-[#cddde6]">
    <div class="container-site grid gap-8 border-b border-white/10 pb-8 sm:grid-cols-2 lg:grid-cols-4">
      <div>
        <p class="mb-1 font-display text-xl font-bold text-white">{{ site.name }}</p>
        <p class="text-sm">{{ site.tagline }}</p>
      </div>

      <div>
        <h2 class="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-skyblue">Explore</h2>
        <ul class="flex flex-col gap-1.5 text-[0.95rem]">
          <li v-for="item in site.nav" :key="item.href">
            <a
              :href="item.href"
              class="text-[#cddde6] no-underline hover:text-white hover:underline"
              @click="onSectionClick(item, $event)"
            >
              {{ item.label }}
            </a>
          </li>
        </ul>
      </div>

      <div>
        <h2 class="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-skyblue">Contact</h2>
        <ul class="flex flex-col gap-1.5 text-[0.95rem]">
          <li>{{ site.address }}</li>
          <li v-for="phone in site.phones" :key="phone">
            <a :href="telHref(phone)" class="text-[#cddde6] no-underline hover:text-white hover:underline">
              {{ phone }}
            </a>
          </li>
          <li v-if="site.email">
            <a :href="`mailto:${site.email}`" class="text-[#cddde6] no-underline hover:text-white hover:underline">
              {{ site.email }}
            </a>
          </li>
        </ul>
      </div>

      <div v-if="site.socials.length">
        <h2 class="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-skyblue">Follow</h2>
        <ul class="flex flex-col gap-1.5 text-[0.95rem]">
          <li v-for="social in site.socials" :key="social.label">
            <a
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              class="text-[#cddde6] no-underline hover:text-white hover:underline"
            >
              {{ social.label }}
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="container-site pt-5 text-[0.86rem] text-[#9db6c3]">
      <p>© {{ year }} {{ site.name }}. All rights reserved.</p>
    </div>
  </footer>
</template>
