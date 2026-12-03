import { getTranslations, setRequestLocale } from 'next-intl/server'
import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle2, Heart, Award, Users, ArrowRight } from 'lucide-react'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { AnimateIn, StaggerIn } from '@/components/shared/AnimateIn'
import { StatsSection } from '@/components/home/StatsSection'
import { BookingCTA } from '@/components/home/BookingCTA'
import { Button } from '@/components/ui/button'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'site' })
  return {
    title: `About Us | ${t('name')}`,
    description: 'Learn about Ayushman Physiofit Rehab Center — our story, mission, values, and the qualified team behind your care.',
  }
}

const VALUES = [
  { icon: Heart,        title: 'Compassion First',         desc: 'Every patient is treated as a person, not a condition. We listen, understand, and care deeply.' },
  { icon: Award,        title: 'Clinical Excellence',      desc: 'All therapists hold BPT/MPT qualifications and stay current with the latest evidence-based techniques.' },
  { icon: Users,        title: 'Patient-Centred Care',     desc: 'Treatment plans are built around your specific goals, lifestyle, and recovery pace.' },
  { icon: CheckCircle2, title: 'Transparency & Honesty',   desc: 'We set realistic expectations and keep you informed at every step of your recovery journey.' },
]

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const [tSite, tCommon] = await Promise.all([
    getTranslations({ locale, namespace: 'site' }),
    getTranslations({ locale, namespace: 'common' }),
  ])

  const phone = tSite('phone')
  const whatsapp = tSite('whatsapp')

  return (
    <>
      {/* Page hero */}
      <section className="relative py-24 bg-gradient-to-br from-teal-900 via-brand-primary to-teal-600 overflow-hidden">
        <div aria-hidden className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/5 blur-3xl pointer-events-none" />
        <div className="container-site relative z-10 text-white text-center">
          <AnimateIn direction="up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-xs font-semibold uppercase tracking-widest mb-6 border border-white/20">
              Our Story
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl mb-4">About Ayushman Physiofit</h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              A team of dedicated physiotherapists committed to restoring your movement, relieving your pain, and improving your quality of life.
            </p>
          </AnimateIn>
        </div>
        <div className="absolute bottom-0 inset-x-0" aria-hidden>
          <svg viewBox="0 0 1440 48" fill="none" className="w-full block">
            <path d="M0 48L1440 48L1440 24C1200 48 960 0 720 0C480 0 240 48 0 24L0 48Z" fill="#FFFDF9" />
          </svg>
        </div>
      </section>

      {/* Mission & Story */}
      <section className="section-padding bg-brand-surface">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimateIn direction="left">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-brand-primary-muted flex items-center justify-center">
                <div className="text-brand-primary/30 text-center">
                  <Heart size={48} />
                  <p className="mt-2 text-sm">Clinic photo</p>
                </div>
              </div>
            </AnimateIn>
            <AnimateIn direction="right" delay={0.1}>
              <span className="inline-block text-brand-primary text-xs font-bold uppercase tracking-widest mb-3">Our Mission</span>
              <h2 className="font-heading text-3xl sm:text-4xl text-brand-text mb-5 leading-tight">
                Healing You Back to Life — One Patient at a Time
              </h2>
              <p className="text-brand-text-muted leading-relaxed mb-4">
                Ayushman Physiofit Rehab Center was founded with a simple but powerful belief: every person deserves access to high-quality physiotherapy care in a warm, supportive environment.
              </p>
              <p className="text-brand-text-muted leading-relaxed mb-6">
                Based in [City], Andhra Pradesh, we serve patients of all ages — from infants with developmental challenges to elderly individuals managing chronic pain. Our team of qualified physiotherapists combines the latest evidence-based techniques with genuine human care.
              </p>
              <Button asChild variant="default" size="lg">
                <Link href="/book">
                  Book Your First Session <ArrowRight size={16} />
                </Link>
              </Button>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-brand-surface-alt">
        <div className="container-site">
          <SectionHeader eyebrow="What We Stand For" title="Our Core Values" className="mb-12" />
          <StaggerIn className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5" staggerDelay={0.07}>
            {VALUES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl p-6 shadow-soft border border-brand-border/40 flex flex-col gap-4">
                <div className="w-11 h-11 rounded-xl bg-brand-primary-muted flex items-center justify-center">
                  <Icon size={22} className="text-brand-primary" />
                </div>
                <h3 className="font-semibold text-brand-text">{title}</h3>
                <p className="text-brand-text-muted text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </StaggerIn>
        </div>
      </section>

      <StatsSection />

      {/* Accreditations / Trust marks */}
      <section className="section-padding bg-brand-surface">
        <div className="container-site text-center">
          <SectionHeader
            eyebrow="Accreditations"
            title="Qualified & Registered"
            subtitle="All our therapists are registered with the Indian Association of Physiotherapists and hold relevant BPT / MPT degrees from recognised universities."
            className="mb-10"
          />
          <AnimateIn>
            <div className="inline-flex flex-wrap gap-3 justify-center">
              {['IAP Registered', 'BPT/MPT Qualified', 'Evidence-Based Practice', 'Patient Safety Focused'].map(tag => (
                <span key={tag} className="px-4 py-2 bg-brand-primary-muted text-brand-primary-dark text-sm font-medium rounded-full border border-brand-primary/20">
                  {tag}
                </span>
              ))}
            </div>
          </AnimateIn>
        </div>
      </section>

      <BookingCTA
        phone={phone}
        whatsapp={whatsapp}
        title="Start Your Recovery Today"
        subtitle="Take the first step. Book your initial assessment with our team."
        bookLabel={tCommon('bookNow')}
        callLabel={tCommon('callUs')}
        whatsappLabel={tCommon('whatsapp')}
      />
    </>
  )
}
