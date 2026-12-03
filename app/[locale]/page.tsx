import { getTranslations, setRequestLocale } from 'next-intl/server'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Star, Shield, Clock, Users, ArrowRight, CheckCircle2, Phone } from 'lucide-react'

// ─── Trust badge data ──────────────────────────────────────────────────────
const TRUST_BADGES = [
  { icon: Star,   labelKey: 'trustRating',    value: '4.9★',  color: 'text-brand-secondary' },
  { icon: Clock,  labelKey: 'trustYears',     value: '10+',   color: 'text-brand-primary'   },
  { icon: Users,  labelKey: 'trustPatients',  value: '5000+', color: 'text-brand-accent'    },
  { icon: Shield, labelKey: 'trustCertified', value: '✓',     color: 'text-green-600'       },
] as const

// ─── Why choose us ────────────────────────────────────────────────────────
const WHY_ITEMS = [
  'Qualified, certified physiotherapists',
  'Personalized treatment plans',
  'State-of-the-art equipment',
  'Warm, friendly environment',
  'Home visits & online sessions',
  'Telugu & English spoken',
]

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'home' })

  return (
    <>
      {/* ══ Hero ══════════════════════════════════════════════════════════ */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-brand-primary-dark via-brand-primary to-teal-500">
        {/* Decorative blobs */}
        <div
          aria-hidden
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/5 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-brand-secondary/10 blur-3xl"
        />

        <div className="container-site relative z-10 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left — text */}
            <div className="text-white">
              <Badge variant="default" className="bg-white/15 text-white border-white/20 mb-6 text-xs uppercase tracking-widest">
                Physiotherapy · Rehabilitation · Wellness
              </Badge>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-normal leading-tight mb-6 text-balance">
                {t('heroHeadline').split('\n').map((line, i) => (
                  <span key={i}>
                    {i > 0 && <br />}
                    {i === 1 ? (
                      <span className="text-brand-secondary-light">{line}</span>
                    ) : line}
                  </span>
                ))}
              </h1>

              <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-lg">
                {t('heroSub')}
              </p>

              <div className="flex flex-wrap gap-4 mb-10">
                <Button asChild size="lg" variant="white" className="font-semibold">
                  <Link href="/book">
                    {t('heroCta')} <ArrowRight size={18} />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline-white">
                  <a href="tel:+91XXXXXXXXXX">
                    <Phone size={18} /> {t('heroCallCta')}
                  </a>
                </Button>
              </div>

              {/* Trust strip */}
              <div className="flex flex-wrap gap-4">
                {TRUST_BADGES.map(({ icon: Icon, labelKey, value, color }) => (
                  <div key={labelKey} className="flex items-center gap-2 text-white/80">
                    <Icon size={16} className={color} />
                    <span className="text-sm font-medium">{t(labelKey)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — floating card composition */}
            <div className="relative hidden lg:block">
              {/* Placeholder clinic photo — replaced via site editor */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-white/10 aspect-[4/5] border border-white/20">
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white/40 gap-3">
                  <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">
                    <Shield size={28} className="text-white/60" />
                  </div>
                  <p className="text-sm">Clinic photo goes here</p>
                  <p className="text-xs opacity-60">Upload via Staff → Site Editor</p>
                </div>
              </div>

              {/* Floating trust cards */}
              {TRUST_BADGES.map(({ icon: Icon, labelKey, value, color }, i) => (
                <div
                  key={labelKey}
                  className={`absolute glass rounded-2xl px-4 py-3 shadow-card flex items-center gap-3
                    ${i === 0 ? '-top-4 left-6'      : ''}
                    ${i === 1 ? 'top-1/3 -left-10'   : ''}
                    ${i === 2 ? 'bottom-16 -right-6'  : ''}
                    ${i === 3 ? '-bottom-4 left-16'   : ''}
                  `}
                >
                  <div className={`w-9 h-9 rounded-xl bg-brand-primary-muted flex items-center justify-center`}>
                    <Icon size={18} className={color} />
                  </div>
                  <div>
                    <p className="text-xs text-brand-text-muted leading-none mb-0.5">
                      {t(labelKey)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 inset-x-0" aria-hidden>
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 60L1440 60L1440 30C1200 60 960 0 720 0C480 0 240 60 0 30L0 60Z" fill="#FFFDF9" />
          </svg>
        </div>
      </section>

      {/* ══ Why choose us (Phase 1 preview) ══════════════════════════════ */}
      <section className="section-padding bg-brand-surface">
        <div className="container-site text-center">
          <Badge variant="default" className="mb-4">Our Promise</Badge>
          <h2 className="text-3xl sm:text-4xl font-heading mb-4 text-brand-text">
            {t('whyTitle')}
          </h2>
          <p className="text-brand-text-muted max-w-xl mx-auto mb-12">
            {t('whySubtitle')}
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {WHY_ITEMS.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 p-4 bg-white rounded-2xl shadow-soft text-left"
              >
                <CheckCircle2 size={18} className="text-brand-primary flex-shrink-0" />
                <span className="text-sm font-medium text-brand-text">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ Phase 1 completion notice — remove in Phase 3 ════════════════ */}
      <section className="py-10 bg-brand-primary-muted border-y border-brand-primary/20">
        <div className="container-site text-center text-brand-primary-dark text-sm">
          <strong>Phase 1 complete.</strong> Full home page content, all public pages, and animations arrive in Phase 3.
        </div>
      </section>
    </>
  )
}
