import { NextRequest, NextResponse } from 'next/server'
import { isSupabaseConfigured } from '@/lib/supabase/client'
import { createClient } from '@/lib/supabase/server'

function generateFallbackSlots(dateStr: string) {
  const slots: { slot_start: string; slot_end: string; is_available: boolean }[] = []
  const day = new Date(dateStr).getUTCDay()

  // Clinic closed on Sundays (0)
  if (day === 0) return slots

  for (let h = 9; h < 19; h++) {
    for (const m of [0, 30]) {
      // Lunch break 13:00–14:00
      if (h === 13) continue
      const pad = (n: number) => String(n).padStart(2, '0')
      const startMin = m + 30
      const endH = startMin === 60 ? h + 1 : h
      const endM = startMin === 60 ? 0 : startMin
      slots.push({
        slot_start: `${pad(h)}:${pad(m)}`,
        slot_end:   `${pad(endH)}:${pad(endM)}`,
        is_available: true,
      })
    }
  }
  return slots
}

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl
  const date = searchParams.get('date')
  const serviceId = searchParams.get('serviceId')

  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json({ error: 'Invalid date' }, { status: 400 })
  }

  // Reject past dates
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  if (new Date(date) < today) {
    return NextResponse.json({ slots: [] })
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ slots: generateFallbackSlots(date) })
  }

  try {
    const supabase = await createClient()
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (supabase as any).rpc('get_available_slots', {
      p_date: date,
      ...(serviceId ? { p_service_id: serviceId } : {}),
    }) as { data: { slot_start: string; slot_end: string; is_available: boolean }[] | null; error: unknown }

    if (error) throw error

    const slots = (data ?? []).map(s => ({
      ...s,
      slot_start: s.slot_start.slice(0, 5),
      slot_end:   s.slot_end.slice(0, 5),
    }))

    return NextResponse.json({ slots })
  } catch {
    return NextResponse.json({ slots: generateFallbackSlots(date) })
  }
}
