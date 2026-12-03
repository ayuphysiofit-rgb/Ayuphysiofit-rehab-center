import { sendWhatsApp } from './whatsapp'
import { sendSMS } from './sms'
import { sendEmail, bookingConfirmationHtml } from './email'
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnySupabase = any

export interface BookingNotificationData {
  bookingId: string
  referenceCode: string
  patientName: string
  patientPhone: string
  patientEmail?: string | null
  serviceName: string
  date: string        // e.g. "Monday, 15 January 2026"
  time: string        // e.g. "10:00 AM"
  visitType: string   // 'clinic' | 'home' | 'online'
  clinicPhone: string
}

async function logNotification(
  supabase: AnySupabase,
  opts: { type: 'whatsapp' | 'sms' | 'email'; provider: string; recipient: string; subject?: string; status: 'sent' | 'failed' | 'skipped'; bookingId?: string; error?: string }
) {
  try {
    await supabase.from('notification_log').insert({
      type: opts.type,
      provider: opts.provider,
      recipient: opts.recipient,
      subject: opts.subject ?? null,
      status: opts.status,
      error: opts.error ?? null,
      booking_id: opts.bookingId ?? null,
    })
  } catch {
    // Non-critical — don't throw
  }
}

export async function sendBookingConfirmation(
  supabase: AnySupabase,
  data: BookingNotificationData
) {
  const { patientName: name, patientPhone: phone, patientEmail: email, serviceName: service, date, time, visitType, referenceCode, bookingId, clinicPhone } = data

  const waBody = `Hi ${name}! ✅ Your appointment at Ayushman Physiofit is confirmed.\n\n📋 Ref: ${referenceCode}\n📅 ${date} at ${time}\n💆 ${service}\n\nAny questions? Reply here or call ${clinicPhone}. See you soon!`

  const smsBody = `Ayushman Physiofit: Appt confirmed for ${name} on ${date} at ${time}. Ref: ${referenceCode}. Contact ${clinicPhone} to reschedule.`

  // Fire all notifications without blocking
  const promises: Promise<void>[] = []

  // 1. Patient WhatsApp
  promises.push((async () => {
    const sent = await sendWhatsApp({ to: phone, body: waBody, bookingId }).catch(() => false)
    await logNotification(supabase, { type: 'whatsapp', provider: 'cloud-api', recipient: phone, status: sent ? 'sent' : 'failed', bookingId })
  })())

  // 2. Patient SMS (fallback)
  promises.push((async () => {
    const sent = await sendSMS({ to: phone, body: smsBody }).catch(() => false)
    await logNotification(supabase, { type: 'sms', provider: 'msg91', recipient: phone, status: sent ? 'sent' : (process.env.MSG91_AUTH_KEY ? 'failed' : 'skipped'), bookingId })
  })())

  // 3. Patient email (if address provided)
  if (email) {
    promises.push((async () => {
      const html = bookingConfirmationHtml({ name, date, time, service, visitType, referenceCode, phone: clinicPhone })
      const sent = await sendEmail({ to: email, subject: `Appointment Confirmed — ${referenceCode}`, html }).catch(() => false)
      await logNotification(supabase, { type: 'email', provider: 'resend', recipient: email, subject: `Appointment Confirmed — ${referenceCode}`, status: sent ? 'sent' : (process.env.RESEND_API_KEY ? 'failed' : 'skipped'), bookingId })
    })())
  }

  // 4. Staff notification (clinic number)
  const clinicWA = process.env.CLINIC_WHATSAPP_NUMBER
  if (clinicWA) {
    promises.push((async () => {
      const staffMsg = `📅 New booking: ${name} (${phone})\nService: ${service}\nDate: ${date} at ${time}\nVisit: ${visitType}\nRef: ${referenceCode}`
      await sendWhatsApp({ to: clinicWA, body: staffMsg, bookingId }).catch(() => {})
    })())
  }

  await Promise.allSettled(promises)
}

export async function sendReminder(
  supabase: AnySupabase,
  data: Omit<BookingNotificationData, 'referenceCode' | 'visitType'> & { referenceCode?: string }
) {
  const { patientName: name, patientPhone: phone, patientEmail: email, serviceName: service, date, time, bookingId, clinicPhone } = data

  const waBody = `Hi ${name}! 👋 Reminder: your Ayushman Physiofit appointment is tomorrow.\n\n📅 ${date} at ${time}\n💆 ${service}\n\nSee you! For changes, call ${clinicPhone}.`

  const sent = await sendWhatsApp({ to: phone, body: waBody, bookingId }).catch(() => false)
  await logNotification(supabase, { type: 'whatsapp', provider: 'cloud-api', recipient: phone, status: sent ? 'sent' : 'skipped', bookingId })

  if (email) {
    const { reminderHtml } = await import('./email')
    const html = reminderHtml({ name, date, time, service, phone: clinicPhone })
    await sendEmail({ to: email, subject: `Appointment Tomorrow — ${time}`, html }).catch(() => {})
  }
}
