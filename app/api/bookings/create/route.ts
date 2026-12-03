import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { isSupabaseConfigured } from '@/lib/supabase/client'
import { bookingSchema } from '@/lib/validators/booking'
import { sendBookingConfirmation } from '@/lib/notifications'

function formatDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}

function formatTime(hhmm: string) {
  const [h, m] = hhmm.split(':').map(Number)
  const ampm = h < 12 ? 'AM' : 'PM'
  const h12 = h % 12 || 12
  return `${h12}:${String(m).padStart(2, '0')} ${ampm}`
}

function referenceCode(id: string) {
  return `APRC-${id.replace(/-/g, '').slice(0, 6).toUpperCase()}`
}

async function verifyTurnstile(token: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) return true  // Skip when not configured

  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ secret, response: token }),
  })
  const data = await res.json()
  return data.success === true
}

export async function POST(req: NextRequest) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: 'Online booking not yet configured.' }, { status: 503 })
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const parse = bookingSchema.safeParse(body)
  if (!parse.success) {
    return NextResponse.json({ error: 'Validation failed.', issues: parse.error.issues }, { status: 422 })
  }

  const data = parse.data

  // Turnstile verification
  if (data.turnstileToken) {
    const valid = await verifyTurnstile(data.turnstileToken).catch(() => false)
    if (!valid) {
      return NextResponse.json({ error: 'Security check failed. Please try again.' }, { status: 400 })
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const admin = createAdminClient() as any

  // Find or create patient
  const phone = data.phone.replace(/\s/g, '')
  let patientId: string

  const { data: existing } = await admin
    .from('patients')
    .select('id')
    .eq('phone', phone)
    .maybeSingle() as { data: { id: string } | null; error: unknown }

  if (existing) {
    patientId = existing.id
    await admin.from('patients').update({
      full_name: data.name,
      ...(data.email ? { email: data.email } : {}),
    }).eq('id', patientId)
  } else {
    const { data: newPatient, error: patientErr } = await admin
      .from('patients')
      .insert({ full_name: data.name, phone, email: data.email ?? null })
      .select('id')
      .single() as { data: { id: string } | null; error: unknown }

    if (patientErr || !newPatient) {
      console.error('[bookings/create] patient insert error', patientErr)
      return NextResponse.json({ error: 'Could not save patient details.' }, { status: 500 })
    }
    patientId = newPatient.id
  }

  // Create booking
  const { data: booking, error: bookingErr } = await admin
    .from('bookings')
    .insert({
      patient_id:    patientId,
      service_id:    data.serviceId,
      booking_date:  data.date,
      start_time:    data.startTime,
      end_time:      data.endTime,
      visit_type:    data.visitType,
      status:        'pending' as const,
      patient_notes: data.notes ?? null,
      is_new_patient: data.isNewPatient,
      consent_given: true,
      consent_at:    new Date().toISOString(),
      payment_status: 'none' as const,
    })
    .select('id')
    .single() as { data: { id: string } | null; error: unknown }

  if (bookingErr || !booking) {
    console.error('[bookings/create] booking insert error', bookingErr)
    return NextResponse.json({ error: 'Could not create booking.' }, { status: 500 })
  }

  const refCode = referenceCode(booking.id)

  // Fire notifications in background (don't block response)
  const clinicPhone = process.env.NEXT_PUBLIC_CLINIC_PHONE ?? '+91 [PHONE]'
  sendBookingConfirmation(admin, {
    bookingId:    booking.id,
    referenceCode: refCode,
    patientName:  data.name,
    patientPhone: phone,
    patientEmail: data.email,
    serviceName:  data.serviceName,
    date:         formatDate(data.date),
    time:         formatTime(data.startTime),
    visitType:    data.visitType,
    clinicPhone,
  }).catch(err => console.error('[notifications error]', err))

  return NextResponse.json({ success: true, bookingId: booking.id, referenceCode: refCode })
}
