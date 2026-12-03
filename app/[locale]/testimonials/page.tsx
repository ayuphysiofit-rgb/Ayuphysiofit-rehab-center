import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Star, Quote } from 'lucide-react'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { AnimateIn, StaggerIn } from '@/components/shared/AnimateIn'
import { BookingCTA } from '@/components/home/BookingCTA'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'site' })
  return {
    title: `Patient Testimonials | ${t('name')}`,
    description: 'Read what our patients say about their experience at Ayushman Physiofit Rehab Center.',
  }
}

const TESTIMONIALS = [
  { name: 'Ravi Kumar', condition: 'Chronic Back Pain', rating: 5, text: 'I had been suffering from severe lower back pain for three years — unable to sit for more than 20 minutes without agony. After 10 sessions at Ayushman Physiofit, I am back to my normal life. The therapist understood exactly what was causing my pain and addressed the root cause rather than just treating symptoms. I cannot recommend this clinic enough.' },
  { name: 'Lakshmi Devi', condition: 'Stroke Recovery (for mother)', rating: 5, text: 'My mother had a stroke six months ago and was unable to walk. The neuro rehabilitation team here has been nothing short of miraculous. They are endlessly patient, explain everything clearly to both the patient and family, and have genuine empathy. My mother is now walking with support and improving every week. We are deeply grateful.' },
  { name: 'Suresh Reddy', condition: 'Frozen Shoulder', rating: 5, text: 'I had frozen shoulder for over a year and could not raise my arm above my waist. I had tried other treatments with no success. After a thorough assessment and 12 personalised sessions here, I have regained nearly full mobility. The therapist also taught me maintenance exercises. Brilliant care throughout.' },
  { name: 'Priya Sharma', condition: 'Pediatric — Developmental Delay', rating: 5, text: 'Our 5-year-old daughter was significantly behind on motor development milestones. The pediatric therapist here works in the most warm, encouraging way. Within two months of weekly sessions, combined with home exercises, we have seen remarkable progress. She is thriving! Thank you so much.' },
  { name: 'Venkata Rao', condition: 'Knee Pain — Online Consultation', rating: 4, text: 'I live 80km away and could not easily travel to the clinic. The online consultation service works extremely well. The assessment via video was thorough, the exercise plan sent afterwards was clear and effective, and follow-up has been prompt. For anyone who cannot visit in person, this is excellent.' },
  { name: 'Ananya Krishnan', condition: 'ACL Surgery Rehabilitation', rating: 5, text: 'After my ACL surgery, I was nervous about rehabilitation. The sports rehab programme here was progressive, challenging, and expertly managed. The therapist knew exactly when to push harder and when to ease back. I returned to playing football in four months, ahead of schedule. Truly exceptional.' },
  { name: 'Mohammed Irfan', condition: 'Neck Pain & Cervical Spondylosis', rating: 5, text: 'Years of desk work had left me with chronic neck pain and tingling in my hands. The physiotherapist here identified the problem quickly, explained it clearly, and designed a treatment plan that combined manual therapy with exercises. Within 8 sessions I was pain-free. The home visit option was also very convenient.' },
  { name: 'Saraswathi G.', condition: 'Post-Hip Replacement', rating: 5, text: 'After my hip replacement surgery, I needed expert physiotherapy to get back on my feet safely. The geriatric care team here was wonderful — patient, gentle, and highly skilled. They came to my home for the first few sessions before I could travel. I am walking unaided now. Perfect care.' },
  { name: 'Kiran Babu', condition: 'Sports Injury — Hamstring', rating: 5, text: 'I am a keen runner and tore my hamstring during a race. The sports physiotherapy team here got me back running in 10 weeks. The progressive rehab programme was well-structured and the therapist was very communicative. The WhatsApp check-ins between sessions were a great touch.' },
]

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={13} className={i < n ? 'fill-brand-secondary text-brand-secondary' : 'text-brand-border'} />
      ))}
    </div>
  )
}

export default async function TestimonialsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const [tSite, tCommon] = await Promise.all([
    getTranslations({ locale, namespace: 'site' }),
    getTranslations({ locale, namespace: 'common' }),
  ])

  return (
    <>
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-teal-900 via-brand-primary to-teal-600 overflow-hidden">
        <div aria-hidden className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/5 blur-3xl pointer-events-none" />
        <div className="container-site relative z-10 text-white text-center">
          <AnimateIn direction="up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-xs font-semibold uppercase tracking-widest mb-6 border border-white/20">
              Real Patient Stories
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl mb-4">What Our Patients Say</h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Read firsthand accounts from patients who have recovered, regained mobility, and returned to the life they love.
            </p>
          </AnimateIn>
          {/* Summary bar */}
          <AnimateIn delay={0.15} className="mt-8 inline-flex items-center gap-3 px-6 py-3 bg-white/15 rounded-2xl border border-white/20 backdrop-blur-sm">
            <span className="font-heading text-3xl text-brand-secondary">4.9</span>
            <div className="text-left">
              <div className="flex gap-0.5 mb-0.5">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={12} className="fill-brand-secondary text-brand-secondary" />)}
              </div>
              <p className="text-white/70 text-xs">Based on 247+ reviews</p>
            </div>
          </AnimateIn>
        </div>
        <div className="absolute bottom-0 inset-x-0" aria-hidden>
          <svg viewBox="0 0 1440 48" fill="none" className="w-full block">
            <path d="M0 48L1440 48L1440 24C1200 48 960 0 720 0C480 0 240 48 0 24L0 48Z" fill="#FFFDF9" />
          </svg>
        </div>
      </section>

      {/* Testimonials masonry */}
      <section className="section-padding bg-brand-surface">
        <div className="container-site">
          <StaggerIn className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5" staggerDelay={0.05}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="break-inside-avoid bg-white rounded-2xl p-6 shadow-soft border border-brand-border/40 flex flex-col gap-4">
                <Quote size={20} className="text-brand-primary/20 flex-shrink-0" />
                <p className="text-brand-text-muted text-sm leading-relaxed flex-1">{t.text}</p>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-brand-text text-sm">{t.name}</p>
                    <p className="text-brand-text-muted text-xs">{t.condition}</p>
                  </div>
                  <Stars n={t.rating} />
                </div>
              </div>
            ))}
          </StaggerIn>
        </div>
      </section>

      <BookingCTA
        phone={tSite('phone')}
        whatsapp={tSite('whatsapp')}
        title="Your Story Starts Here"
        subtitle="Join thousands of patients who have reclaimed their movement and quality of life."
        bookLabel={tCommon('bookNow')}
        callLabel={tCommon('callUs')}
        whatsappLabel={tCommon('whatsapp')}
      />
    </>
  )
}
