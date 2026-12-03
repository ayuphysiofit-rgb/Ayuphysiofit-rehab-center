interface SMSMessage {
  to: string
  body: string
}

export async function sendSMS(msg: SMSMessage): Promise<boolean> {
  const authKey = process.env.MSG91_AUTH_KEY
  const senderId = process.env.MSG91_SENDER_ID ?? 'APRCFT'

  if (!authKey) {
    console.log('[SMS skipped — MSG91 not configured]', msg.to)
    return false
  }

  const mobile = msg.to.replace(/\D/g, '')
  const to = mobile.startsWith('91') ? mobile : `91${mobile}`

  const res = await fetch('https://api.msg91.com/api/v5/flow/', {
    method: 'POST',
    headers: {
      authkey: authKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      template_id: process.env.MSG91_TEMPLATE_ID ?? '',
      sender: senderId,
      short_url: '0',
      mobiles: to,
      // Fallback: plain SMS if template not set
      message: msg.body,
    }),
  })

  if (!res.ok) {
    const err = await res.text()
    console.error('[SMS error]', res.status, err)
    return false
  }

  return true
}
