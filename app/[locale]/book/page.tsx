import { getTranslations, setRequestLocale } from 'next-intl/server'
import Link from 'next/link'
import { Phone, MessageCircle, Clock, ArrowRight } from 'lucide-react'
import { AnimateIn, StaggerIn } from '@/components/shared/AnimateIn'
import { BookingWizard } from '@/components/booking/BookingWizard'
import { isSupabaseConfigured } from '@/lib/supabase/client'
import { createClient } from '@/lib/supabase/server'
import { STATIC_SERVICES } from '@/lib/data/static'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'site' })
  return {
    title: `Book Appointment | ${t('name')}`,
    description: 'Book your physiotherapy appointment online at Ayushman Physiofit Rehab Center.',
  }
}

const HOW_STEPS = [
  { n: '1', title: 'Choose Service',       desc: 'Select the type of physiotherapy you need.' },
  { n: '2', title: 'Pick Date & Time',     desc: 'Choose from available slots.' },
  { n: '3', title: 'Your Details',         desc: 'Provide your name and contact number.' },
  { n: '4', title: 'Instant Confirmation', desc: 'Get confirmed via WhatsApp and SMS.' },
]

export default async function BookPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const tSite = await getTranslations({ locale, namespace: 'site' })

  const phone    = tSite('phone')
  const whatsapp = tSite('whatsapp')
  const waLink   = `https://wa.me/${whatsapp.replace(/\D/g, '')}`

  let services = STATIC_SERVICES
  const supabaseReady = isSupabaseConfigured()

  if (supabaseReady) {
    const supabase = await createClient()
    const { data } = await supabase.from('services').select('*').eq('is_active', true).order('order_index')
    if (data?.length) services = data
  }

  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? null

  return (
    <>
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-teal-900 via-brand-primary to-teal-600 overflow-hidden">
        <div aria-hidden className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/5 blur-3xl pointer-events-none" />
        <div className="container-site relative z-10 text-white text-center">
          <AnimateIn direction="up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-xs font-semibold uppercase tracking-widest mb-5 border border-white/20">
              Book Appointment
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl mb-3">Start Your Recovery Today</h1>
            <p className="text-white/80 max-w-lg mx-auto">
              {supabaseReady
                ? 'Book online in under 2 minutes. Instant confirmation via WhatsApp.'
                : 'Book your appointment by calling or WhatsApp. We confirm instantly.'}
            </p>
          </AnimateIn>
        </div>
        <div className="absolute bottom-0 inset-x-0" aria-hidden>
          <svg viewBox="0 0 1440 48" fill="none" className="w-full block">
            <path d="M0 48L1440 48L1440 24C1200 48 960 0 720 0C480 0 240 48 0 24L0 48Z" fill="#FFFDF9" />
          </svg>
        </div>
      </section>

      <section className="section-padding bg-brand-surface">
        <div className="container-site">
          <div className="grid lg:grid-cols-3 gap-8 items-start">

            {/* Main — Wizard or fallback */}
            <div className="lg:col-span-2">
              {supabaseReady ? (
                <div className="bg-white rounded-3xl shadow-soft border border-brand-border/40 p-6 sm:p-8">
                  <BookingWizard
                    services={services}
                    locale={locale}
                    clinicPhone={phone}
                    whatsappNumber={whatsapp}
                    turnstileSiteKey={turnstileSiteKey}
                  />
                </div>
              ) : (
                <div className="bg-white rounded-3xl shadow-soft border border-brand-border/40 p-8 text-center">
                  <p className="text-brand-text-muted mb-6 text-sm">
                    Online booking is being set up. Book now by WhatsApp or phone — we confirm instantly.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href={waLink}
                      target="_blank" rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-semibold transition-colors"
                    >
                      <MessageCircle size={18} /> Book via WhatsApp
                    </a>
                    <a
                      href={`tel:${phone.replace(/\s/g, '')}`}
                      className="flex items-center justify-center gap-2 px-6 py-3 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-xl font-semibold transition-colors"
                    >
                      <Phone size={18} /> {phone}
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              {/* How it works */}
              <div className="bg-white rounded-2xl shadow-soft border border-brand-border/40 p-5">
                <h3 className="font-semibold text-brand-text mb-4 text-sm">How It Works</h3>
                <StaggerIn className="space-y-3" staggerDelay={0.06}>
                  {HOW_STEPS.map(({ n, title, desc }) => (
                    <div key={n} className="flex gap-3">
                      <div className="w-6 h-6 rounded-full bg-brand-primary text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                        {n}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-brand-text">{title}</p>
                        <p className="text-xs text-brand-text-muted">{desc}</p>
                      </div>
                    </div>
                  ))}
                </StaggerIn>
              </div>

              {/* Quick contact */}
              <div className="bg-brand-primary rounded-2xl p-5 text-white">
                <h3 className="font-semibold mb-2 text-sm">Prefer to call?</h3>
                <p className="text-white/80 text-xs mb-4">Our team is happy to book by phone. Mon–Sat 9 AM–7 PM.</p>
                <div className="space-y-2">
                  <a href={`tel:${phone.replace(/\s/g, '')}`}
                    className="flex items-center gap-2 px-4 py-2.5 bg-white/15 hover:bg-white/25 rounded-xl text-sm font-medium transition-colors">
                    <Phone size={15} /> {phone}
                  </a>
                  <a href={waLink} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 bg-green-500 hover:bg-green-600 rounded-xl text-sm font-medium transition-colors">
                    <MessageCircle size={15} /> WhatsApp
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="bg-white rounded-2xl shadow-soft border border-brand-border/40 p-5">
                <h3 className="font-semibold text-brand-text mb-2 text-sm flex items-center gap-2">
                  <Clock size={14} className="text-brand-primary" /> Clinic Hours
                </h3>
                <p className="text-sm text-brand-text-muted">{tSite('hours')}</p>
                <p className="text-xs text-brand-text-muted mt-1">Sunday: Closed</p>
                <Link href="/contact" className="mt-3 inline-flex items-center gap-1 text-xs text-brand-primary hover:underline">
                  Get directions <ArrowRight size={11} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
