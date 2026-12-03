'use client'

import { useState, useCallback } from 'react'
import { ChevronRight, Loader2 } from 'lucide-react'
import { StepService } from './StepService'
import { StepDateTime } from './StepDateTime'
import { StepDetails } from './StepDetails'
import { StepReview } from './StepReview'
import { StepSuccess } from './StepSuccess'
import { EMPTY_BOOKING, type BookingState, type WizardStep } from './types'
import type { Service } from '@/lib/types/supabase'

const STEPS: { id: WizardStep; label: string }[] = [
  { id: 'service',  label: 'Service'  },
  { id: 'datetime', label: 'Date & Time' },
  { id: 'details',  label: 'Details'  },
  { id: 'review',   label: 'Review'   },
]

interface Props {
  services: Service[]
  locale: string
  clinicPhone: string
  whatsappNumber: string
  turnstileSiteKey: string | null
}

export function BookingWizard({ services, locale, clinicPhone, whatsappNumber, turnstileSiteKey }: Props) {
  const [step, setStep] = useState<WizardStep>('service')
  const [booking, setBooking] = useState<BookingState>(EMPTY_BOOKING)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [result, setResult] = useState<{ referenceCode: string } | null>(null)
  const [detailsValid, setDetailsValid] = useState(false)

  const stepIndex = STEPS.findIndex(s => s.id === step)

  const update = useCallback((patch: Partial<BookingState>) => {
    setBooking(b => ({ ...b, ...patch }))
  }, [])

  function canAdvance() {
    if (step === 'service')  return !!booking.serviceName
    if (step === 'datetime') return !!booking.date && !!booking.startTime
    if (step === 'details')  return detailsValid && booking.consent
    if (step === 'review')   return !turnstileSiteKey || !!booking.turnstileToken
    return false
  }

  function advance() {
    const order: WizardStep[] = ['service', 'datetime', 'details', 'review']
    const idx = order.indexOf(step as typeof order[0])
    if (idx < order.length - 1) setStep(order[idx + 1])
  }

  function back() {
    const order: WizardStep[] = ['service', 'datetime', 'details', 'review']
    const idx = order.indexOf(step as typeof order[0])
    if (idx > 0) setStep(order[idx - 1])
  }

  async function submit() {
    setSubmitting(true)
    setSubmitError(null)
    try {
      const res = await fetch('/api/bookings/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          serviceId:    booking.serviceId,
          serviceName:  booking.serviceName,
          visitType:    booking.visitType,
          date:         booking.date,
          startTime:    booking.startTime,
          endTime:      booking.endTime,
          name:         booking.name,
          phone:        booking.phone.replace(/\s/g, ''),
          email:        booking.email || null,
          notes:        booking.notes || null,
          isNewPatient: booking.isNewPatient,
          consent:      booking.consent,
          turnstileToken: booking.turnstileToken,
        }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        setSubmitError(data.error ?? 'Something went wrong. Please try again.')
        return
      }
      setResult({ referenceCode: data.referenceCode })
      setStep('success')
    } catch {
      setSubmitError('Network error. Please check your connection and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (step === 'success' && result) {
    return (
      <StepSuccess
        referenceCode={result.referenceCode}
        name={booking.name}
        date={booking.date}
        startTime={booking.startTime}
        serviceName={booking.serviceName}
        clinicPhone={clinicPhone}
        whatsappNumber={whatsappNumber}
      />
    )
  }

  return (
    <div>
      {/* Progress bar */}
      <div className="flex items-center gap-1 mb-8">
        {STEPS.map((s, i) => (
          <div key={s.id} className="flex items-center flex-1">
            <div className={`flex items-center gap-1.5 flex-shrink-0 ${i <= stepIndex ? 'opacity-100' : 'opacity-40'}`}>
              <div className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
                i < stepIndex  ? 'bg-brand-primary text-white' :
                i === stepIndex ? 'bg-brand-primary text-white ring-4 ring-brand-primary/20' :
                'bg-brand-border text-brand-text-muted'
              }`}>
                {i < stepIndex ? '✓' : i + 1}
              </div>
              <span className={`text-xs font-medium hidden sm:block ${i === stepIndex ? 'text-brand-primary' : 'text-brand-text-muted'}`}>
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`flex-1 h-0.5 mx-2 rounded-full ${i < stepIndex ? 'bg-brand-primary' : 'bg-brand-border'}`} />
            )}
          </div>
        ))}
      </div>

      {/* Step content */}
      <div className="min-h-[320px]">
        {step === 'service' && (
          <StepService
            services={services}
            value={booking}
            onSelect={(id, name, vt) => update({ serviceId: id, serviceName: name, visitType: vt })}
            locale={locale}
          />
        )}
        {step === 'datetime' && (
          <StepDateTime
            value={booking}
            onSelect={(date, start, end) => update({ date, startTime: start, endTime: end })}
          />
        )}
        {step === 'details' && (
          <StepDetails
            value={booking}
            onChange={update}
            onValidChange={setDetailsValid}
          />
        )}
        {step === 'review' && (
          <StepReview
            state={booking}
            onTurnstileToken={token => update({ turnstileToken: token })}
            turnstileSiteKey={turnstileSiteKey}
          />
        )}
      </div>

      {/* Error */}
      {submitError && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
          {submitError}
        </div>
      )}

      {/* Nav buttons */}
      <div className="flex gap-3 mt-6 pt-6 border-t border-brand-border/40">
        {stepIndex > 0 && (
          <button
            type="button"
            onClick={back}
            className="px-5 py-2.5 rounded-xl border border-brand-border text-brand-text-muted hover:border-brand-primary hover:text-brand-primary transition-colors text-sm font-medium"
          >
            Back
          </button>
        )}
        <div className="flex-1" />
        {step !== 'review' ? (
          <button
            type="button"
            onClick={advance}
            disabled={!canAdvance()}
            className="flex items-center gap-2 px-6 py-2.5 bg-brand-primary text-white rounded-xl text-sm font-semibold hover:bg-brand-primary-dark disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Continue <ChevronRight size={16} />
          </button>
        ) : (
          <button
            type="button"
            onClick={submit}
            disabled={!canAdvance() || submitting}
            className="flex items-center gap-2 px-6 py-2.5 bg-brand-primary text-white rounded-xl text-sm font-semibold hover:bg-brand-primary-dark disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {submitting ? <><Loader2 size={16} className="animate-spin" /> Confirming…</> : 'Confirm Booking'}
          </button>
        )}
      </div>
    </div>
  )
}
