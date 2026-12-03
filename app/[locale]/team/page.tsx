import { getTranslations, setRequestLocale } from 'next-intl/server'
import Image from 'next/image'
import Link from 'next/link'
import { User, ArrowRight } from 'lucide-react'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { AnimateIn, StaggerIn } from '@/components/shared/AnimateIn'
import { BookingCTA } from '@/components/home/BookingCTA'
import { Button } from '@/components/ui/button'
import { isSupabaseConfigured } from '@/lib/supabase/client'
import { createClient } from '@/lib/supabase/server'
import { STATIC_TEAM } from '@/lib/data/static'
import type { TeamMember } from '@/lib/types/supabase'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'site' })
  return {
    title: `Our Team | ${t('name')}`,
    description: 'Meet the qualified physiotherapists at Ayushman Physiofit Rehab Center.',
  }
}

function MemberCard({ member, locale }: { member: TeamMember; locale: string }) {
  const name = locale === 'te' ? (member.name_te ?? member.name_en) : member.name_en
  const role = locale === 'te' ? (member.role_te ?? member.role_en) : member.role_en
  const bio = locale === 'te' ? (member.bio_te ?? member.bio_en) : member.bio_en

  return (
    <div className="bg-white rounded-3xl shadow-soft border border-brand-border/40 overflow-hidden group">
      {/* Photo */}
      <div className="relative h-56 bg-brand-primary-muted flex items-center justify-center">
        {member.photo_url ? (
          <Image src={member.photo_url} alt={name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <User size={56} className="text-brand-primary/30" />
        )}
      </div>

      <div className="p-6">
        <h2 className="font-heading text-xl text-brand-text mb-0.5">{name}</h2>
        {role && <p className="text-brand-primary font-medium text-sm mb-2">{role}</p>}
        {member.qualifications && (
          <p className="text-brand-text-muted text-xs mb-3">{member.qualifications}</p>
        )}
        {bio && (
          <p className="text-brand-text-muted text-sm leading-relaxed mb-4 line-clamp-4">{bio}</p>
        )}
        {member.specialties && member.specialties.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {member.specialties.map(s => (
              <span key={s} className="px-2 py-0.5 bg-brand-primary-muted text-brand-primary-dark text-xs rounded-full">
                {s}
              </span>
            ))}
          </div>
        )}
        {member.languages && member.languages.length > 0 && (
          <p className="text-brand-text-light text-xs">
            Speaks: {member.languages.join(', ')}
          </p>
        )}
      </div>
    </div>
  )
}

export default async function TeamPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const [tSite, tCommon] = await Promise.all([
    getTranslations({ locale, namespace: 'site' }),
    getTranslations({ locale, namespace: 'common' }),
  ])

  let members = STATIC_TEAM
  if (isSupabaseConfigured()) {
    const supabase = await createClient()
    const { data } = await supabase.from('team_members').select('*').eq('is_visible', true).order('order_index')
    if (data?.length) members = data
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
              The People Behind Your Care
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl mb-4">Meet Our Team</h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Qualified physiotherapists who bring clinical expertise, genuine compassion, and a commitment to your recovery.
            </p>
          </AnimateIn>
        </div>
        <div className="absolute bottom-0 inset-x-0" aria-hidden>
          <svg viewBox="0 0 1440 48" fill="none" className="w-full block">
            <path d="M0 48L1440 48L1440 24C1200 48 960 0 720 0C480 0 240 48 0 24L0 48Z" fill="#FFFDF9" />
          </svg>
        </div>
      </section>

      {/* Team grid */}
      <section className="section-padding bg-brand-surface">
        <div className="container-site">
          <StaggerIn className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7" staggerDelay={0.07}>
            {members.map(m => (
              <MemberCard key={m.id} member={m} locale={locale} />
            ))}
          </StaggerIn>
        </div>
      </section>

      {/* Join us */}
      <section className="section-padding bg-brand-surface-alt">
        <div className="container-site text-center max-w-2xl mx-auto">
          <AnimateIn direction="up">
            <SectionHeader
              eyebrow="Join Our Team"
              title="We're Growing"
              subtitle="Are you a passionate physiotherapist looking to make a difference? We'd love to hear from you."
            />
            <div className="mt-8">
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">
                  Get in Touch <ArrowRight size={16} />
                </Link>
              </Button>
            </div>
          </AnimateIn>
        </div>
      </section>

      <BookingCTA
        phone={phone}
        whatsapp={whatsapp}
        title="Book With Our Team"
        subtitle="Choose your preferred therapist at the time of booking, or let us recommend the best match for your condition."
        bookLabel={tCommon('bookNow')}
        callLabel={tCommon('callUs')}
        whatsappLabel={tCommon('whatsapp')}
      />
    </>
  )
}
