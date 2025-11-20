import { createClient } from '@supabase/supabase-js'

// Mock Supabase client for development/testing
const mockClient = {
  from: () => ({
    select: () => ({
      order: () => ({
        limit: () => ({
          single: async () => ({ data: null, error: null }),
          range: () => ({
            eq: async () => ({ data: [], error: null }),
            order: () => ({
              eq: async () => ({ data: [], error: null })
            })
          })
        }),
        eq: async () => ({ data: [], error: null })
      }),
      eq: () => ({
        single: async () => ({ data: null, error: null })
      })
    }),
    insert: () => ({
      select: async () => ({ data: [], error: null })
    })
  })
} as any

// Use mock data if environment variables are not set
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : mockClient