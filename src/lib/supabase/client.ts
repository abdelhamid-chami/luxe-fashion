import { createBrowserClient } from '@supabase/ssr'
import { Database } from './database.types' // Mettre à jour si des types générés sont ajoutés un jour

export function createClient() {
  // Gracefully handle missing keys during development
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder'
  )
}
