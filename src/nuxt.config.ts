// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  components: true,
  devtools: { enabled: true },
  modules: ['@pinia/nuxt', 'nuxt-svg-icon-sprite', '@nuxtjs/supabase'],
  runtimeConfig: {
    supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
    public: {
      supabaseUrl: process.env.SUPABASE_URL || '',
      supabaseAnonKey: process.env.SUPABASE_ANON_KEY || '',
    },
  },
  supabase: {
    redirect: false,
  },
  alias: {
    '@fonts': '/fonts',
    '@scss': '/scss',
  },
  vite: {
    resolve: {
      alias: {
        '@scss': '/scss',
      },
    },
  },
  svgIconSprite: {
    sprites: {
      default: {
        importPatterns: ['~/assests/icons/*.svg'],
      },
    },
  },
})
