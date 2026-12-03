// Content helper for public pages.
// Reads from site_content table when Supabase is configured.
// Falls back to the JSON messages files otherwise.
// Phase 3 pages import this instead of calling getTranslations directly for
// user-editable sections.

import { isSupabaseConfigured } from './client'
import type { SiteContent } from '@/lib/types/supabase'

type ContentMap = Record<string, string>

export async function getSectionContent(
  section: string,
  locale: 'en' | 'te',
  fallback: ContentMap = {}
): Promise<ContentMap> {
  if (!isSupabaseConfigured()) {
    return fallback
  }

  try {
    // Dynamically import to avoid loading Supabase in every page at build time
    const { createClient } = await import('./server')
    const supabase = await createClient()

    const { data, error } = await supabase
      .from('site_content')
      .select('key, value_en, value_te')
      .eq('section', section)

    if (error || !data) return fallback

    return data.reduce<ContentMap>((acc, row: SiteContent) => {
      const value = locale === 'te' ? (row.value_te ?? row.value_en) : row.value_en
      if (value) acc[row.key] = value
      return acc
    }, { ...fallback })
  } catch {
    return fallback
  }
}

// Fetch clinic settings with fallback defaults
export async function getClinicSettings() {
  const defaults = {
    clinic_name:   'Ayushman Physiofit Rehab Center',
    phone:         '+91 [PHONE]',
    whatsapp:      '+91 [WHATSAPP]',
    email:         'info@ayushmanphysiofit.com',
    address_en:    '[Address], Andhra Pradesh',
    city:          '[City]',
    google_maps_url: null as string | null,
    google_place_id: null as string | null,
  }

  if (!isSupabaseConfigured()) return defaults

  try {
    const { createClient } = await import('./server')
    const supabase = await createClient()
    const { data } = await supabase
      .from('clinic_settings')
      .select('*')
      .eq('id', 1)
      .single()

    return data ?? defaults
  } catch {
    return defaults
  }
}
