<script setup lang="ts">
const { active, selectTab, syncFromHash } = useActiveTab()

onMounted(syncFromHash)
</script>

<template>
  <nav
    id="section-tabs"
    class="sticky top-[76px] z-40 border-b border-line bg-white"
    aria-label="Sections"
  >
    <div class="container-site flex items-center justify-start gap-1 overflow-x-auto [scrollbar-width:none] sm:justify-center sm:gap-7 [&::-webkit-scrollbar]:hidden">
      <a
        v-for="tab in sectionTabs"
        :key="tab.id"
        :href="`#${tab.id}`"
        class="relative shrink-0 select-none px-2.5 pb-4 pt-4 text-[0.95rem] no-underline transition-colors after:absolute after:inset-x-2.5 after:bottom-2.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-[#38B6FF] after:transition-transform after:duration-300 after:content-[''] hover:text-[#38B6FF] hover:after:scale-x-100 motion-reduce:after:transition-none"
        :class="active === tab.id ? 'text-[#38B6FF] after:scale-x-100' : 'text-ink'"
        :aria-current="active === tab.id ? 'page' : undefined"
        @click.prevent="selectTab(tab.id)"
      >
        {{ tab.label }}
      </a>
    </div>
  </nav>
</template>
