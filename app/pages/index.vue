<script setup lang="ts">
import { site } from '~/data/site'

const { active } = useActiveTab()

useSeoMeta({
  title: site.name,
  description: site.description,
  ogTitle: site.name,
  ogDescription: site.description,
  ogType: 'website',
  twitterCard: 'summary_large_image',
})
</script>

<template>
  <div>
    <SiteHeader />
    <HeroSection />
    <TabNav />

    <RoomsSection v-show="active === 'rooms'" />
    <AmenitiesSection v-show="active === 'amenities'" />
    <DiningSection v-show="active === 'dining'" />
    <GallerySection v-show="active === 'gallery'" />
    <MapSection v-show="active === 'map'" />
    <ReviewsSection v-show="active === 'reviews'" />
    <ContactSection v-show="active === 'contact'" />
  </div>
</template>
