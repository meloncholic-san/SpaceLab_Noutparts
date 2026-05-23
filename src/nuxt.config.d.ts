import 'nuxt-svg-icon-sprite'

declare module 'nuxt/schema' {
  interface NuxtConfig {
    svgIconSprite?: {
      sprites?: {
        default?: {
          importPatterns?: string[]
        }
      }
    }
  }
}
declare module '#supabase/server' {
  import type { SupabaseClient } from '@supabase/supabase-js'
  import type { H3Event } from 'h3'

  export function serverSupabaseClient(event: H3Event): Promise<SupabaseClient>
  export function serverSupabaseUser(event: H3Event): Promise<any | null>
  export function serverSupabaseSession(event: H3Event): Promise<any | null>
  export function serverSupabaseServiceRole(event: H3Event): SupabaseClient
}

