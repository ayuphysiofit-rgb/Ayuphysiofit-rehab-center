import { getTranslations, setRequestLocale } from 'next-intl/server'
import { AnimateIn } from '@/components/shared/AnimateIn'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'site' })
  return { title: `Terms of Service | ${t('name')}` }
}

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <section className="section-padding bg-brand-surface">
      <div className="container-site max-w-3xl mx-auto">
        <AnimateIn direction="up">
          <h1 className="font-heading text-3xl sm:text-4xl text-brand-text mb-2">Terms of Service</h1>
          <p className="text-brand-text-muted text-sm mb-10">Last updated: January 2026</p>

          <div className="prose prose-sm sm:prose max-w-none prose-headings:font-heading prose-headings:text-brand-text prose-p:text-brand-text-muted prose-p:leading-relaxed prose-li:text-brand-text-muted">
            <h2>1. Acceptance of Terms</h2>
            <p>By using the Ayushman Physiofit Rehab Center website and booking services, you agree to these terms. If you do not agree, please do not use our services.</p>

            <h2>2. Appointment Booking</h2>
            <ul>
              <li>Appointments are confirmed via SMS/WhatsApp after booking.</li>
              <li>We ask for at least 24 hours' notice for cancellations or rescheduling.</li>
              <li>Late cancellations or no-shows may be subject to a cancellation fee.</li>
              <li>We reserve the right to reschedule appointments in exceptional circumstances, with as much notice as possible.</li>
            </ul>

            <h2>3. Medical Disclaimer</h2>
            <p>Content on this website, including the Symptom Checker, is for general information only and does not constitute medical advice, diagnosis, or treatment. Always consult a qualified healthcare professional for medical concerns. In an emergency, call 108 (India emergency services) immediately.</p>

            <h2>4. Payments</h2>
            <ul>
              <li>Payments are processed securely via Razorpay.</li>
              <li>Advance payments are non-refundable within 24 hours of the appointment.</li>
              <li>Refunds for cancelled appointments (with sufficient notice) will be processed within 5–7 working days.</li>
            </ul>

            <h2>5. Patient Records</h2>
            <p>Treatment notes and reports are confidential and stored securely. Access is limited to the treating therapist and authorised clinic staff. Records are retained for a minimum of 7 years as required by Indian healthcare regulations.</p>

            <h2>6. Online Exercise Videos</h2>
            <p>Exercise videos on this website are for general guidance. They do not replace a personalised treatment plan. If you experience increased pain during any exercise, stop immediately and consult a physiotherapist.</p>

            <h2>7. Intellectual Property</h2>
            <p>All website content — text, images, videos, and design — is the property of Ayushman Physiofit Rehab Center. Reproduction without permission is prohibited.</p>

            <h2>8. Limitation of Liability</h2>
            <p>To the maximum extent permitted by law, Ayushman Physiofit Rehab Center shall not be liable for indirect, incidental, or consequential damages arising from the use of our website or services.</p>

            <h2>9. Governing Law</h2>
            <p>These terms are governed by the laws of India. Any disputes shall be subject to the jurisdiction of courts in [City], Andhra Pradesh.</p>

            <h2>10. Changes</h2>
            <p>We may update these terms at any time. Continued use of our services after changes constitutes acceptance of the revised terms.</p>

            <h2>11. Contact</h2>
            <p>For questions about these terms, contact us at <a href="mailto:info@ayushmanphysiofit.com" className="text-brand-primary">info@ayushmanphysiofit.com</a>.</p>
          </div>
        </AnimateIn>
      </div>
    </section>
  )
}
