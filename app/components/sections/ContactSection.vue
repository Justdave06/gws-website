<script setup lang="ts">
import { site } from '~/data/site'

const hasBooking = computed(() => Boolean(site.bookingUrl))

function telHref(phone: string) {
  const digits = phone.replace(/\D/g, '')
  return `tel:+${digits.startsWith('0') ? `63${digits.slice(1)}` : digits}`
}
</script>

<template>
  <section id="contact" class="scroll-mt-[76px] bg-gradient-to-b from-skyblue-soft to-white py-18">
    <div class="container-site">
      <SectionHeading
        title="Contact & Booking"
        intro="[Add your booking instructions here.]"
      />

      <div class="grid gap-6 sm:grid-cols-2">
        <div class="rounded-xl border border-line bg-white p-7">
          <h3 class="mb-1 mt-4 text-xs font-bold uppercase tracking-[0.14em] text-ocean first:mt-0">Visit us</h3>
          <p class="text-ink">{{ site.address }}</p>

          <h3 class="mb-1 mt-4 text-xs font-bold uppercase tracking-[0.14em] text-ocean">Call or text</h3>
          <ul class="text-lg font-semibold">
            <li v-for="phone in site.phones" :key="phone">
              <a class="text-ocean no-underline hover:underline" :href="telHref(phone)">{{ phone }}</a>
            </li>
          </ul>

          <template v-if="site.email">
            <h3 class="mb-1 mt-4 text-xs font-bold uppercase tracking-[0.14em] text-ocean">Email</h3>
            <p>
              <a class="text-ocean no-underline hover:underline" :href="`mailto:${site.email}`">{{ site.email }}</a>
            </p>
          </template>
        </div>

        <div class="flex flex-col items-start gap-4 rounded-xl border border-line bg-gradient-to-br from-[#eaf7fd] to-skyblue-soft p-7">
          <h3 class="font-display text-2xl">Ready to book?</h3>
          <p class="text-muted">
            {{
              hasBooking
                ? 'Message us to check availability and reserve your stay.'
                : 'The booking link will be added here soon. For now, call or text the numbers on the left.'
            }}
          </p>

          <a
            v-if="hasBooking"
            class="inline-flex items-center justify-center rounded-full bg-ocean px-8 py-3 text-base font-semibold text-white no-underline transition hover:bg-ocean-dark"
            :href="site.bookingUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            Message us to book
          </a>
          <span
            v-else
            class="inline-flex cursor-not-allowed items-center justify-center rounded-full bg-[#e7eef2] px-8 py-3 text-base font-semibold text-[#8397a3]"
            aria-disabled="true"
          >
            Booking link coming soon
          </span>

          <ul v-if="site.socials.length" class="flex flex-wrap gap-3 font-semibold">
            <li v-for="social in site.socials" :key="social.label">
              <a :href="social.url" target="_blank" rel="noopener noreferrer" class="text-ocean hover:underline">
                {{ social.label }}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
