// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  content: {
    build: {
      markdown: {
        highlight: {
          langs: ["php"],
          // Theme used in all color schemes.
          theme: "solarized-light",
        },
      },
    },
  },
  modules: ["@nuxt/content", "@nuxtjs/tailwindcss", "@pinia/nuxt"],

  tailwindcss: {
    cssPath: "~/assets/css/main.css",
    configPath: "tailwind.config.ts",
  },
});
