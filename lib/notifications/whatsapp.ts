interface WAMessage {
  to: string      // E.164 without +
  body: string
  bookingId?: string
}

function e164(phone: string): string {
  const digits = phone.replace(/\D/g, '')
  return digits.startsWith('91') ? digits : `91${digits}`
}

export async function sendWhatsApp(msg: WAMessage): Promise<boolean> {
  const token = process.env.WHATSAPP_API_TOKEN
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID

  if (!token || !phoneNumberId) {
    console.log('[WhatsApp skipped — not configured]', msg.to, msg.body.slice(0, 60))
    return false
  }

  const to = e164(msg.to)

  const res = await fetch(
    `https://graph.facebook.com/v19.0/${phoneNumberId}/messages`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to,
        type: 'text',
        text: { body: msg.body },
      }),
    }
  )

  if (!res.ok) {
    const err = await res.text()
    console.error('[WhatsApp error]', res.status, err)
    return false
  }

  return true
}
