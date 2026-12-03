import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { isSupabaseConfigured } from '@/lib/supabase/client'
import { sendReminder } from '@/lib/notifications'

// Vercel Cron — called daily at 08:00 IST (02:30 UTC)
// Sends 24-hour reminders to patients with appointments tomorrow

export async function GET(req: NextRequest) {
  // Verify cron secret to prevent unauthorised calls
  const auth = req.headers.get('authorization')
  if (process.env.CRON_SECRET && auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ skipped: true, reason: 'Supabase not configured' })
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const admin = createAdminClient() as any

  // Get tomorrow's date in YYYY-MM-DD
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const tomorrowStr = tomorrow.toISOString().slice(0, 10)

  const clinicPhone = process.env.NEXT_PUBLIC_CLINIC_PHONE ?? '+91 [PHONE]'

  type BookingRow = { id: string; start_time: string; booking_date: string; reminder_sent: boolean; patients: { full_name: string; phone: string; email?: string } | null; services: { name_en: string } | null }

  // Fetch all confirmed/pending bookings for tomorrow that haven't been reminded
  const { data: bookings, error } = await admin
    .from('bookings')
    .select('id, start_time, booking_date, reminder_sent, patients ( full_name, phone, email ), services ( name_en )')
    .eq('booking_date', tomorrowStr)
    .in('status', ['confirmed', 'pending'])
    .eq('reminder_sent', false) as { data: BookingRow[] | null; error: unknown }

  if (error) {
    console.error('[reminders cron] fetch error', error)
    return NextResponse.json({ error: 'DB error' }, { status: 500 })
  }

  if (!bookings?.length) {
    return NextResponse.json({ sent: 0, message: 'No reminders to send' })
  }

  let sent = 0
  const dateLabel = new Date(tomorrowStr + 'T00:00:00Z').toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  })

  for (const b of bookings) {
    if (!b.patients?.phone) continue

    const [h, m] = b.start_time.split(':').map(Number)
    const timeLabel = `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`

    await sendReminder(admin, {
      bookingId:    b.id,
      patientName:  b.patients.full_name,
      patientPhone: b.patients.phone,
      patientEmail: b.patients.email,
      serviceName:  b.services?.name_en ?? 'Physiotherapy session',
      date:         dateLabel,
      time:         timeLabel,
      clinicPhone,
    }).catch(err => console.error('[reminder error]', b.id, err))

    // Mark reminder sent
    await admin.from('bookings').update({ reminder_sent: true }).eq('id', b.id)
    sent++
  }

  return NextResponse.json({ sent, date: tomorrowStr })
}
