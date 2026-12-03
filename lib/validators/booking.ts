import { z } from 'zod'

const phone = z.string()
  .min(10, 'Enter a valid Indian mobile number')
  .regex(/^[6-9]\d{9}$/, 'Enter a 10-digit Indian mobile number (e.g. 98765 43210)')

export const bookingSchema = z.object({
  serviceId:    z.string().uuid().nullable(),
  serviceName:  z.string().min(1, 'Please select a service'),
  visitType:    z.enum(['clinic', 'home', 'online'] as const),
  date:         z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date'),
  startTime:    z.string().regex(/^\d{2}:\d{2}$/, 'Invalid time'),
  endTime:      z.string().regex(/^\d{2}:\d{2}$/, 'Invalid time'),
  name:         z.string().min(2, 'Please enter your full name').max(100),
  phone:        phone,
  email:        z.string().email('Invalid email address').or(z.literal('')).nullable(),
  notes:        z.string().max(500, 'Notes too long').nullable(),
  isNewPatient: z.boolean(),
  consent:      z.literal(true, { message: 'You must agree to continue' }),
  turnstileToken: z.string().nullable(),
})

export type BookingPayload = z.infer<typeof bookingSchema>
