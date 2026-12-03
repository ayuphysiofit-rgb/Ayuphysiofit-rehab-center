import { Resend } from 'resend'

interface EmailPayload {
  to: string
  subject: string
  html: string
}

export async function sendEmail(payload: EmailPayload): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.log('[Email skipped — Resend not configured]', payload.to)
    return false
  }

  const resend = new Resend(apiKey)
  const from = `${process.env.RESEND_FROM_NAME ?? 'Ayushman Physiofit'} <${process.env.RESEND_FROM_EMAIL ?? 'noreply@ayushmanphysiofit.com'}>`

  const { error } = await resend.emails.send({ from, ...payload })

  if (error) {
    console.error('[Email error]', error)
    return false
  }

  return true
}

export function bookingConfirmationHtml(opts: {
  name: string
  date: string
  time: string
  service: string
  visitType: string
  referenceCode: string
  phone: string
}): string {
  const visitLabel = opts.visitType === 'home' ? 'Home Visit' : opts.visitType === 'online' ? 'Online / Video' : 'In-Clinic'
  return `
<!DOCTYPE html><html><body style="font-family:sans-serif;color:#1C1917;max-width:560px;margin:auto;padding:24px">
<div style="background:#0D9488;padding:24px 32px;border-radius:16px 16px 0 0">
  <h1 style="color:white;font-size:22px;margin:0">Appointment Confirmed</h1>
  <p style="color:rgba(255,255,255,0.8);margin:4px 0 0">Ayushman Physiofit Rehab Center</p>
</div>
<div style="background:white;padding:24px 32px;border:1px solid #E7E5E4;border-top:none;border-radius:0 0 16px 16px">
  <p style="margin:0 0 16px">Dear <strong>${opts.name}</strong>,</p>
  <p style="margin:0 0 20px;color:#78716C">Your appointment has been confirmed. Here are your details:</p>
  <table style="width:100%;border-collapse:collapse;margin-bottom:20px">
    <tr><td style="padding:8px 0;color:#78716C;font-size:13px">Reference</td><td style="padding:8px 0;font-weight:600">${opts.referenceCode}</td></tr>
    <tr><td style="padding:8px 0;color:#78716C;font-size:13px">Service</td><td style="padding:8px 0">${opts.service}</td></tr>
    <tr><td style="padding:8px 0;color:#78716C;font-size:13px">Date</td><td style="padding:8px 0">${opts.date}</td></tr>
    <tr><td style="padding:8px 0;color:#78716C;font-size:13px">Time</td><td style="padding:8px 0">${opts.time}</td></tr>
    <tr><td style="padding:8px 0;color:#78716C;font-size:13px">Session Type</td><td style="padding:8px 0">${visitLabel}</td></tr>
  </table>
  <div style="background:#F0FDFB;padding:12px 16px;border-radius:8px;margin-bottom:20px">
    <p style="margin:0;font-size:13px;color:#0F766E">Need to reschedule or cancel? Call or WhatsApp us at <strong>${opts.phone}</strong> at least 24 hours in advance.</p>
  </div>
  <p style="margin:0;font-size:12px;color:#A8A29E">We look forward to seeing you. If you have any questions, please do not hesitate to contact us.</p>
</div>
</body></html>`
}

export function reminderHtml(opts: {
  name: string
  date: string
  time: string
  service: string
  phone: string
}): string {
  return `
<!DOCTYPE html><html><body style="font-family:sans-serif;color:#1C1917;max-width:560px;margin:auto;padding:24px">
<div style="background:#F59E0B;padding:24px 32px;border-radius:16px 16px 0 0">
  <h1 style="color:white;font-size:22px;margin:0">Appointment Reminder</h1>
</div>
<div style="background:white;padding:24px 32px;border:1px solid #E7E5E4;border-top:none;border-radius:0 0 16px 16px">
  <p>Dear <strong>${opts.name}</strong>, your appointment is <strong>tomorrow</strong>:</p>
  <p><strong>${opts.date}</strong> at <strong>${opts.time}</strong><br/>Service: ${opts.service}</p>
  <p style="font-size:13px;color:#78716C">Need to reschedule? Call ${opts.phone} as soon as possible.</p>
</div>
</body></html>`
}
