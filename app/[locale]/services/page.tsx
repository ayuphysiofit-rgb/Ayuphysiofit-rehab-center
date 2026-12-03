import { getTranslations, setRequestLocale } from 'next-intl/server'
import Link from 'next/link'
import { Activity, Brain, Baby, Heart, Home, Video, ArrowRight, Clock, Package } from 'lucide-react'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { AnimateIn, StaggerIn } from '@/components/shared/AnimateIn'
import { BookingCTA } from '@/components/home/BookingCTA'
import { Button } from '@/components/ui/button'
import { isSupabaseConfigured } from '@/lib/supabase/client'
import { createClient } from '@/lib/supabase/server'
import { STATIC_SERVICES } from '@/lib/data/static'
import type { Service } from '@/lib/types/supabase'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'site' })
  return {
    title: `Services | ${t('name')}`,
    description: 'Orthopedic, neuro, pediatric, geriatric physiotherapy, home visits, and online consultations at Ayushman Physiofit Rehab Center.',
  }
}

const ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Activity, Brain, Baby, Heart, Home, Video,
}
const CATEGORY_ICONS: Record<string, string> = {
  orthopedic: 'Activity', neuro: 'Brain', pediatric: 'Baby',
  geriatric: 'Heart', home_visit: 'Home', online: 'Video',
}
const CATEGORY_COLORS: Record<string, { bg: string; icon: string; border: string }> = {
  orthopedic: { bg: 'bg-blue-50',   icon: 'text-blue-600',   border: 'border-blue-100' },
  neuro:      { bg: 'bg-purple-50', icon: 'text-purple-600', border: 'border-purple-100' },
  pediatric:  { bg: 'bg-pink-50',   icon: 'text-pink-500',   border: 'border-pink-100' },
  geriatric:  { bg: 'bg-rose-50',   icon: 'text-rose-500',   border: 'border-rose-100' },
  home_visit: { bg: 'bg-amber-50',  icon: 'text-amber-600',  border: 'border-amber-100' },
  online:     { bg: 'bg-teal-50',   icon: 'text-teal-600',   border: 'border-teal-100' },
}

function ServiceCard({ service, locale }: { service: Service; locale: string }) {
  const name = locale === 'te' ? (service.name_te ?? service.name_en) : service.name_en
  const desc = locale === 'te' ? (service.description_te ?? service.description_en) : service.description_en
  const conditions = locale === 'te' ? (service.conditions_te ?? service.conditions_en ?? []) : (service.conditions_en ?? [])
  const expect = locale === 'te' ? (service.what_to_expect_te ?? service.what_to_expect_en) : service.what_to_expect_en
  const iconKey = service.icon ?? CATEGORY_ICONS[service.category] ?? 'Activity'
  const Icon = ICONS[iconKey] ?? Activity
  const colors = CATEGORY_COLORS[service.category] ?? CATEGORY_COLORS.orthopedic

  return (
    <div id={service.slug} className="scroll-mt-24 bg-white rounded-3xl shadow-soft border border-brand-border/40 overflow-hidden">
      <div className={`p-6 ${colors.bg} border-b ${colors.border}`}>
        <div className="flex items-start gap-4">
          <div className={`w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm flex-shrink-0`}>
            <Icon size={24} className={colors.icon} />
          </div>
          <div className="flex-1">
            <h2 className="font-heading text-xl text-brand-text mb-1">{name}</h2>
            {desc && <p className="text-brand-text-muted text-sm leading-relaxed">{desc}</p>}
          </div>
        </div>
      </div>

      <div className="p-6 grid sm:grid-cols-2 gap-6">
        {conditions.length > 0 && (
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-text-muted mb-3">We Treat</h3>
            <ul className="space-y-1.5">
              {conditions.map((c: string) => (
                <li key={c} className="flex items-center gap-2 text-sm text-brand-text">
                  <span className={`w-1.5 h-1.5 rounded-full ${colors.icon.replace('text-', 'bg-')} flex-shrink-0`} />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="space-y-4">
          {expect && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-brand-text-muted mb-2">What to Expect</h3>
              <p className="text-sm text-brand-text-muted leading-relaxed">{expect}</p>
            </div>
          )}
          <div className="flex flex-wrap gap-3">
            {service.typical_sessions && (
              <div className="flex items-center gap-1.5 text-xs text-brand-text-muted">
                <Clock size={12} className="text-brand-primary" />
                Typically {service.typical_sessions} sessions
              </div>
            )}
            {service.package_sessions && service.package_price && (
              <div className="flex items-center gap-1.5 text-xs text-brand-text-muted">
                <Package size={12} className="text-brand-secondary" />
                Package: {service.package_sessions} sessions
              </div>
            )}
          </div>
          <Button asChild variant="default" size="sm">
            <Link href="/book">
              Book this service <ArrowRight size={14} />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const [tSite, tCommon] = await Promise.all([
    getTranslations({ locale, namespace: 'site' }),
    getTranslations({ locale, namespace: 'common' }),
  ])

  let services = STATIC_SERVICES
  if (isSupabaseConfigured()) {
    const supabase = await createClient()
    const { data } = await supabase.from('services').select('*').eq('is_active', true).order('order_index')
    if (data?.length) services = data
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
              What We Treat
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl mb-4">Our Services</h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Comprehensive physiotherapy and rehabilitation for every stage of life — from infants to seniors, clinic to home.
            </p>
          </AnimateIn>
        </div>
        <div className="absolute bottom-0 inset-x-0" aria-hidden>
          <svg viewBox="0 0 1440 48" fill="none" className="w-full block">
            <path d="M0 48L1440 48L1440 24C1200 48 960 0 720 0C480 0 240 48 0 24L0 48Z" fill="#FFFDF9" />
          </svg>
        </div>
      </section>

      {/* Quick jump nav */}
      <section className="sticky top-16 z-30 bg-white/90 backdrop-blur-sm border-b border-brand-border/60 py-3">
        <div className="container-site">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-0.5">
            {services.map(s => {
              const name = locale === 'te' ? (s.name_te ?? s.name_en) : s.name_en
              const colors = CATEGORY_COLORS[s.category] ?? CATEGORY_COLORS.orthopedic
              const iconKey = s.icon ?? CATEGORY_ICONS[s.category] ?? 'Activity'
              const Icon = ICONS[iconKey] ?? Activity
              return (
                <a
                  key={s.slug}
                  href={`#${s.slug}`}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors hover:${colors.bg} ${colors.icon} border border-transparent hover:${colors.border} flex-shrink-0`}
                >
                  <Icon size={12} />
                  {name}
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* Service cards */}
      <section className="section-padding bg-brand-surface">
        <div className="container-site max-w-4xl mx-auto space-y-8">
          {services.map((s, i) => (
            <AnimateIn key={s.id} delay={i * 0.05}>
              <ServiceCard service={s} locale={locale} />
            </AnimateIn>
          ))}
        </div>
      </section>

      <BookingCTA
        phone={phone}
        whatsapp={whatsapp}
        title="Ready to Start Your Treatment?"
        subtitle="Book your initial assessment. Our therapists will design a personalised plan for you."
        bookLabel={tCommon('bookNow')}
        callLabel={tCommon('callUs')}
        whatsappLabel={tCommon('whatsapp')}
      />
    </>
  )
}
