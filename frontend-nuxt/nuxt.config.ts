// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  css: ["@picocss/pico"],
  devServer: {
    port: 3001
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true }
})
