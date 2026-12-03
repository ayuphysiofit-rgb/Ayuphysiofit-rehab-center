'use client'

import { useEffect, useRef } from 'react'
import { Calendar, Clock, User, Phone, Mail, MapPin, FileText } from 'lucide-react'
import type { BookingState } from './types'

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

function friendlyDate(iso: string) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-').map(Number)
  const dow = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
  return `${dow[new Date(y, m - 1, d).getDay()]}, ${d} ${MONTHS[m - 1]} ${y}`
}

function friendlyTime(hhmm: string) {
  if (!hhmm) return ''
  const [h, min] = hhmm.split(':').map(Number)
  return `${h % 12 || 12}:${String(min).padStart(2,'0')} ${h < 12 ? 'AM' : 'PM'}`
}

interface TurnstileProps { siteKey: string; onToken: (token: string) => void }

function Turnstile({ siteKey, onToken }: TurnstileProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const id = 'cf-turnstile-script'
    if (!document.getElementById(id)) {
      const s = document.createElement('script')
      s.id = id
      s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js'
      s.async = true
      document.head.appendChild(s)
    }

    const timer = setInterval(() => {
      if (ref.current && (window as any).turnstile && !ref.current.firstChild) {
        (window as any).turnstile.render(ref.current, {
          sitekey: siteKey,
          callback: (token: string) => onToken(token),
          'expired-callback': () => onToken(''),
        })
        clearInterval(timer)
      }
    }, 200)

    return () => clearInterval(timer)
  }, [siteKey, onToken])

  return <div ref={ref} />
}

interface Props {
  state: BookingState
  onTurnstileToken: (token: string) => void
  turnstileSiteKey: string | null
}

export function StepReview({ state, onTurnstileToken, turnstileSiteKey }: Props) {
  const rows: { icon: React.ComponentType<{ size?: number; className?: string }>; label: string; value: string }[] = [
    { icon: FileText,  label: 'Service',      value: state.serviceName },
    { icon: MapPin,    label: 'Session Type', value: state.visitType === 'home' ? 'Home Visit' : state.visitType === 'online' ? 'Online / Video' : 'At Clinic' },
    { icon: Calendar,  label: 'Date',         value: friendlyDate(state.date) },
    { icon: Clock,     label: 'Time',         value: friendlyTime(state.startTime) },
    { icon: User,      label: 'Name',         value: state.name },
    { icon: Phone,     label: 'Mobile',       value: `+91 ${state.phone}` },
    ...(state.email ? [{ icon: Mail, label: 'Email', value: state.email }] : []),
  ]

  return (
    <div>
      <h2 className="font-heading text-xl text-brand-text mb-1">Review & Confirm</h2>
      <p className="text-brand-text-muted text-sm mb-6">Please check your booking details before submitting.</p>

      <div className="bg-white rounded-2xl border border-brand-border/40 overflow-hidden shadow-soft mb-6">
        {rows.map(({ icon: Icon, label, value }, i) => (
          <div key={label} className={`flex items-center gap-3 px-5 py-3.5 ${i < rows.length - 1 ? 'border-b border-brand-border/40' : ''}`}>
            <Icon size={15} className="text-brand-primary flex-shrink-0" />
            <span className="text-xs text-brand-text-muted w-24 flex-shrink-0">{label}</span>
            <span className="text-sm text-brand-text font-medium">{value}</span>
          </div>
        ))}
      </div>

      {state.notes && (
        <div className="bg-brand-surface-alt rounded-xl p-4 mb-5">
          <p className="text-xs font-medium text-brand-text-muted mb-1">Your Notes</p>
          <p className="text-sm text-brand-text">{state.notes}</p>
        </div>
      )}

      {/* Turnstile */}
      {turnstileSiteKey && (
        <div className="mb-5">
          <Turnstile siteKey={turnstileSiteKey} onToken={onTurnstileToken} />
        </div>
      )}

      <p className="text-xs text-brand-text-muted">
        By confirming, you agree to our{' '}
        <a href="/terms" target="_blank" className="text-brand-primary hover:underline">Terms of Service</a> and{' '}
        <a href="/privacy" target="_blank" className="text-brand-primary hover:underline">Privacy Policy</a>.
      </p>
    </div>
  )
}
