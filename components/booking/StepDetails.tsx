'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useEffect } from 'react'
import type { BookingState } from './types'

const detailsSchema = z.object({
  name:         z.string().min(2, 'Enter your full name'),
  phone:        z.string().min(10, 'Enter a valid mobile number').regex(/^[6-9]\d{9}$/, 'Enter a 10-digit Indian number'),
  email:        z.string().email('Invalid email').or(z.literal('')),
  notes:        z.string().max(500).optional(),
  isNewPatient: z.boolean(),
  consent:      z.boolean().refine(v => v === true, 'You must agree to continue'),
})

type Fields = z.infer<typeof detailsSchema>

interface Props {
  value: Pick<BookingState, 'name' | 'phone' | 'email' | 'notes' | 'isNewPatient' | 'consent'>
  onChange: (fields: Partial<BookingState>) => void
  onValidChange: (valid: boolean) => void
}

export function StepDetails({ value, onChange, onValidChange }: Props) {
  const { register, watch, formState: { errors, isValid }, trigger } = useForm<Fields>({
    resolver: zodResolver(detailsSchema),
    defaultValues: {
      name:         value.name,
      phone:        value.phone,
      email:        value.email,
      notes:        value.notes,
      isNewPatient: value.isNewPatient,
      consent:      value.consent,
    },
    mode: 'onChange',
  })

  const watched = watch()

  useEffect(() => {
    onChange({
      name:         watched.name ?? '',
      phone:        watched.phone ?? '',
      email:        watched.email ?? '',
      notes:        watched.notes ?? '',
      isNewPatient: watched.isNewPatient ?? true,
      consent:      watched.consent ?? false,
    })
    onValidChange(isValid)
  }, [JSON.stringify(watched), isValid]) // eslint-disable-line react-hooks/exhaustive-deps

  const field = (cls = '') =>
    `w-full px-4 py-2.5 rounded-xl border text-sm text-brand-text placeholder:text-brand-text-muted focus:outline-none focus:ring-2 focus:ring-brand-primary/40 transition-shadow ${cls}`

  return (
    <div>
      <h2 className="font-heading text-xl text-brand-text mb-1">Your Details</h2>
      <p className="text-brand-text-muted text-sm mb-6">We use these details to confirm your appointment and send reminders.</p>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-brand-text mb-1.5">Full Name *</label>
          <input {...register('name')} placeholder="e.g. Ravi Kumar" className={field(errors.name ? 'border-red-400' : 'border-brand-border')} />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-medium text-brand-text mb-1.5">Mobile Number *</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-text-muted text-sm">+91</span>
            <input {...register('phone')} placeholder="98765 43210" inputMode="tel" maxLength={10}
              className={`${field(errors.phone ? 'border-red-400' : 'border-brand-border')} pl-12`} />
          </div>
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-medium text-brand-text mb-1.5">Email Address <span className="text-brand-text-muted font-normal">(optional)</span></label>
          <input {...register('email')} type="email" placeholder="ravi@example.com"
            className={field(errors.email ? 'border-red-400' : 'border-brand-border')} />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-medium text-brand-text mb-1.5">Brief Description of Symptoms <span className="text-brand-text-muted font-normal">(optional)</span></label>
          <textarea {...register('notes')} rows={3} placeholder="e.g. Lower back pain for 3 months, worse in the morning…"
            className={`${field(errors.notes ? 'border-red-400' : 'border-brand-border')} resize-none`} />
          <p className="text-brand-text-muted text-xs mt-0.5">{(watched.notes ?? '').length}/500</p>
        </div>

        {/* New patient toggle */}
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" {...register('isNewPatient')} className="w-4 h-4 rounded border-brand-border text-brand-primary focus:ring-brand-primary/40 focus:ring-2" />
          <span className="text-sm text-brand-text">I am a new patient (first visit)</span>
        </label>

        {/* Consent */}
        <div className="p-4 bg-brand-primary-muted rounded-2xl border border-brand-primary/20">
          <label className="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" {...register('consent')} className="w-4 h-4 rounded border-brand-primary/40 text-brand-primary focus:ring-brand-primary/40 focus:ring-2 mt-0.5 flex-shrink-0" />
            <span className="text-xs text-brand-primary-dark leading-relaxed">
              I consent to Ayushman Physiofit Rehab Center contacting me at the details provided to confirm and manage this appointment, and to store my information in accordance with their <a href="/privacy" target="_blank" className="underline">Privacy Policy</a>.
            </span>
          </label>
          {errors.consent && <p className="text-red-500 text-xs mt-1.5 ml-7">{errors.consent.message}</p>}
        </div>
      </div>
    </div>
  )
}
