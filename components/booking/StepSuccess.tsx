import Link from 'next/link'
import { CheckCircle2, Calendar, Phone, MessageCircle, Home } from 'lucide-react'

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

function friendlyDate(iso: string) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}

function friendlyTime(hhmm: string) {
  if (!hhmm) return ''
  const [h, min] = hhmm.split(':').map(Number)
  return `${h % 12 || 12}:${String(min).padStart(2,'0')} ${h < 12 ? 'AM' : 'PM'}`
}

interface Props {
  referenceCode: string
  name: string
  date: string
  startTime: string
  serviceName: string
  clinicPhone: string
  whatsappNumber: string
}

export function StepSuccess({ referenceCode, name, date, startTime, serviceName, clinicPhone, whatsappNumber }: Props) {
  const waLink = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}`

  return (
    <div className="text-center py-4">
      <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
        <CheckCircle2 size={40} className="text-green-500" />
      </div>

      <h2 className="font-heading text-2xl text-brand-text mb-2">Booking Confirmed!</h2>
      <p className="text-brand-text-muted mb-6">
        Thank you, {name}. We've received your booking and will confirm it shortly via WhatsApp or SMS.
      </p>

      {/* Reference */}
      <div className="inline-block bg-brand-primary-muted border border-brand-primary/20 rounded-2xl px-6 py-4 mb-6">
        <p className="text-xs text-brand-primary-dark mb-1">Booking Reference</p>
        <p className="font-heading text-2xl text-brand-primary font-bold tracking-wider">{referenceCode}</p>
        <p className="text-xs text-brand-text-muted mt-1">Keep this for your records</p>
      </div>

      {/* Summary */}
      <div className="bg-white rounded-2xl border border-brand-border/40 p-5 mb-6 text-left space-y-2.5">
        <div className="flex items-center gap-3">
          <Calendar size={14} className="text-brand-primary" />
          <span className="text-sm text-brand-text">{friendlyDate(date)} at {friendlyTime(startTime)}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="w-3.5 h-3.5" />
          <span className="text-sm text-brand-text-muted">{serviceName}</span>
        </div>
      </div>

      {/* Quick actions */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
        <a
          href={waLink}
          target="_blank" rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 px-5 py-2.5 bg-green-500 hover:bg-green-600 text-white rounded-xl text-sm font-semibold transition-colors"
        >
          <MessageCircle size={16} /> WhatsApp Us
        </a>
        <a
          href={`tel:${clinicPhone.replace(/\s/g, '')}`}
          className="flex items-center justify-center gap-2 px-5 py-2.5 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-xl text-sm font-semibold transition-colors"
        >
          <Phone size={16} /> {clinicPhone}
        </a>
      </div>

      <div className="bg-brand-surface-alt rounded-2xl p-4 mb-6 text-left">
        <p className="text-xs font-semibold text-brand-text mb-2">What to bring to your appointment:</p>
        <ul className="text-xs text-brand-text-muted space-y-1">
          <li>• Any relevant X-rays, MRI, or scan reports</li>
          <li>• Doctor's referral letter (if you have one)</li>
          <li>• Comfortable, loose-fitting clothing</li>
          <li>• Arrive 10 minutes early to complete a short form</li>
        </ul>
      </div>

      <Link href="/" className="inline-flex items-center gap-2 text-sm text-brand-primary hover:underline">
        <Home size={14} /> Back to home
      </Link>
    </div>
  )
}
