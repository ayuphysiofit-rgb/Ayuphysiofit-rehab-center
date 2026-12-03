// Admin client — uses service-role key, bypasses RLS.
// NEVER import this in client components or expose to the browser.
// Use only in: Route Handlers, Server Actions, Vercel Cron functions.
import { createClient } from '@supabase/supabase-js'
import type { Database } from '@/lib/types/supabase'

export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !key) {
    throw new Error(
      'Supabase admin credentials not configured. ' +
      'Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.'
    )
  }

  return createClient<Database>(url, key, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  })
}
