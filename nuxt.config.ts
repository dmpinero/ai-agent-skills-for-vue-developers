// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/ui', '@nuxtjs/mcp-toolkit'],
  css: ['~/assets/css/main.css'],
  mcp: {
    name: 'Short Links MCP Server',
    description: 'Create, inspect, update and delete short links backed by SQLite.',
    instructions: 'Use the short-link tools to manage links in the local SQLite store. Public redirects are handled by the root code route.',
  },
  nitro: {
    experimental: { asyncContext: true },
  },
})
