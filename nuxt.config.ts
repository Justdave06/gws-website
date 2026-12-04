
import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  components: [
    { path: '~/components/layout', pathPrefix: false },
    { path: '~/components/sections', pathPrefix: false },
    { path: '~/components/ui', pathPrefix: false },
  ],

  css: ['~/assets/css/main.css'],

  
vite: {
  plugins: [tailwindcss()],
  server: {
    allowedHosts: [
      '.trycloudflare.com',
      '.lhr.life',
      '.localhost.run',
      '.loca.lt',
      '.ngrok-free.app',
    ],
  },
},


  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Glan Whitesand Beach Resort',
      meta: [
        {
          name: 'description',
          content:
            'Beachfront stays in Purok Seaside, Brgy. Kaptan, Glan, Sarangani. Plan your seaside getaway at Glan Whitesand Beach Resort.',
        },
        { name: 'theme-color', content: '#63bde5' },
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    },
  },

  nitro: {
    preset: 'static',
    prerender: {
      crawlLinks: true,
    },
  },
})
