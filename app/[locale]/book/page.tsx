import { getTranslations, setRequestLocale } from 'next-intl/server'
import Link from 'next/link'
import { Calendar, Clock, Phone, MessageCircle, ArrowRight } from 'lucide-react'
import { AnimateIn, StaggerIn } from '@/components/shared/AnimateIn'
import { Button } from '@/components/ui/button'
import { isSupabaseConfigured } from '@/lib/supabase/client'
import { createClient } from '@/lib/supabase/server'
import { STATIC_SERVICES } from '@/lib/data/static'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'site' })
  return {
    title: `Book Appointment | ${t('name')}`,
    description: 'Book your physiotherapy appointment at Ayushman Physiofit Rehab Center.',
  }
}

const STEPS = [
  { n: '1', title: 'Choose Service',    desc: 'Select the type of physiotherapy you need.' },
  { n: '2', title: 'Pick a Date & Time', desc: 'Choose from available slots that suit your schedule.' },
  { n: '3', title: 'Your Details',       desc: 'Provide your contact information and any notes.' },
  { n: '4', title: 'Confirmation',       desc: 'Receive instant confirmation via SMS and WhatsApp.' },
]

export default async function BookPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const tSite = await getTranslations({ locale, namespace: 'site' })

  let services = STATIC_SERVICES
  if (isSupabaseConfigured()) {
    const supabase = await createClient()
    const { data } = await supabase.from('services').select('id,name_en,name_te,category,slug').eq('is_active', true).order('order_index')
    if (data?.length) services = data as typeof services
  }

  const phone = tSite('phone')
  const whatsapp = tSite('whatsapp')

  return (
    <>
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-teal-900 via-brand-primary to-teal-600 overflow-hidden">
        <div aria-hidden className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/5 blur-3xl pointer-events-none" />
        <div className="container-site relative z-10 text-white text-center">
          <AnimateIn direction="up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-xs font-semibold uppercase tracking-widest mb-6 border border-white/20">
              Book Appointment
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl mb-4">Start Your Recovery Today</h1>
            <p className="text-white/80 text-lg max-w-xl mx-auto">
              Your first step towards pain-free living is one click away. Online booking is coming shortly — in the meantime, reach us directly.
            </p>
          </AnimateIn>
        </div>
        <div className="absolute bottom-0 inset-x-0" aria-hidden>
          <svg viewBox="0 0 1440 48" fill="none" className="w-full block">
            <path d="M0 48L1440 48L1440 24C1200 48 960 0 720 0C480 0 240 48 0 24L0 48Z" fill="#FFFDF9" />
          </svg>
        </div>
      </section>

      {/* How it works */}
      <section className="section-padding bg-brand-surface">
        <div className="container-site max-w-4xl mx-auto">
          <h2 className="font-heading text-2xl text-brand-text text-center mb-10">How It Works</h2>
          <StaggerIn className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5" staggerDelay={0.08}>
            {STEPS.map(({ n, title, desc }) => (
              <div key={n} className="text-center">
                <div className="w-12 h-12 rounded-full bg-brand-primary text-white font-heading text-xl flex items-center justify-center mx-auto mb-3 shadow-soft">
                  {n}
                </div>
                <h3 className="font-semibold text-brand-text mb-1">{title}</h3>
                <p className="text-brand-text-muted text-sm">{desc}</p>
              </div>
            ))}
          </StaggerIn>
        </div>
      </section>

      {/* Coming soon / contact CTA */}
      <section className="section-padding bg-brand-surface-alt">
        <div className="container-site max-w-2xl mx-auto text-center">
          <AnimateIn direction="up">
            <div className="bg-white rounded-3xl shadow-soft border border-brand-border/40 p-10">
              <div className="w-16 h-16 rounded-2xl bg-brand-primary-muted flex items-center justify-center mx-auto mb-5">
                <Calendar size={28} className="text-brand-primary" />
              </div>
              <h2 className="font-heading text-2xl text-brand-text mb-3">Online Booking Opening Soon</h2>
              <p className="text-brand-text-muted mb-8">
                Our full online booking system is being set up. You can book immediately by calling or WhatsApp — we confirm all appointments instantly.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <a
                  href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`}
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-semibold transition-colors"
                >
                  <MessageCircle size={18} /> Book via WhatsApp
                </a>
                <a
                  href={`tel:${phone.replace(/\s/g, '')}`}
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-xl font-semibold transition-colors"
                >
                  <Phone size={18} /> Call to Book
                </a>
              </div>

              <div className="p-4 bg-brand-primary-muted rounded-xl text-sm text-brand-primary-dark">
                <Clock size={14} className="inline mr-1.5" />
                We're available Mon–Sat, 9 AM–7 PM. After-hours WhatsApp messages are replied to next morning.
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Services quick list */}
      <section className="section-padding bg-brand-surface">
        <div className="container-site max-w-3xl mx-auto">
          <h2 className="font-heading text-2xl text-brand-text text-center mb-8">What Would You Like Help With?</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {services.map(s => {
              const name = locale === 'te' ? (s.name_te ?? s.name_en) : s.name_en
              return (
                <Link
                  key={s.id}
                  href={`/services#${s.slug}`}
                  className="flex items-center justify-between px-5 py-3.5 bg-white rounded-2xl shadow-soft border border-brand-border/40 hover:border-brand-primary/40 hover:shadow-card transition-all group"
                >
                  <span className="text-sm font-medium text-brand-text group-hover:text-brand-primary transition-colors">{name}</span>
                  <ArrowRight size={14} className="text-brand-primary/40 group-hover:text-brand-primary group-hover:translate-x-1 transition-all" />
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
