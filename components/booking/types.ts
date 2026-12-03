import type { VisitType } from '@/lib/types/supabase'

export interface BookingState {
  serviceId:    string | null
  serviceName:  string
  visitType:    VisitType
  date:         string    // YYYY-MM-DD
  startTime:    string    // HH:MM
  endTime:      string    // HH:MM
  name:         string
  phone:        string
  email:        string
  notes:        string
  isNewPatient: boolean
  consent:      boolean
  turnstileToken: string | null
}

export const EMPTY_BOOKING: BookingState = {
  serviceId: null, serviceName: '', visitType: 'clinic',
  date: '', startTime: '', endTime: '',
  name: '', phone: '', email: '', notes: '',
  isNewPatient: true, consent: false, turnstileToken: null,
}

export type WizardStep = 'service' | 'datetime' | 'details' | 'review' | 'success'
