import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Hero } from '@/components/home/Hero'
import { ServicesHighlight } from '@/components/home/ServicesHighlight'
import { WhyChooseUs } from '@/components/home/WhyChooseUs'
import { StatsSection } from '@/components/home/StatsSection'
import { TeamPreview } from '@/components/home/TeamPreview'
import { ReviewsSection } from '@/components/home/ReviewsSection'
import { GalleryTeaser } from '@/components/home/GalleryTeaser'
import { BookingCTA } from '@/components/home/BookingCTA'
import { ContactStrip } from '@/components/home/ContactStrip'
import { isSupabaseConfigured } from '@/lib/supabase/client'
import { createClient } from '@/lib/supabase/server'
import { STATIC_SERVICES, STATIC_TEAM, STATIC_GALLERY } from '@/lib/data/static'

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  const [t, tSite, tCommon] = await Promise.all([
    getTranslations({ locale, namespace: 'home' }),
    getTranslations({ locale, namespace: 'site' }),
    getTranslations({ locale, namespace: 'common' }),
  ])

  let services = STATIC_SERVICES
  let teamMembers = STATIC_TEAM
  let gallery = STATIC_GALLERY

  if (isSupabaseConfigured()) {
    const supabase = await createClient()
    const [{ data: dbServices }, { data: dbTeam }, { data: dbGallery }] = await Promise.all([
      supabase.from('services').select('*').eq('is_active', true).order('order_index'),
      supabase.from('team_members').select('*').eq('is_visible', true).order('order_index'),
      supabase.from('gallery').select('*').eq('is_visible', true).order('order_index').limit(6),
    ])
    if (dbServices?.length) services = dbServices
    if (dbTeam?.length) teamMembers = dbTeam
    if (dbGallery?.length) gallery = dbGallery
  }

  const phone = tSite('phone')
  const whatsapp = tSite('whatsapp')
  const email = tSite('email')
  const address = tSite('address')
  const hours = tSite('hours')

  return (
    <>
      <Hero
        headline={t('heroHeadline')}
        sub={t('heroSub')}
        ctaBook={t('heroCta')}
        ctaCall={t('heroCallCta')}
        phone={phone}
        badges={{
          trustRating: t('trustRating'),
          trustYears: t('trustYears'),
          trustPatients: t('trustPatients'),
          trustCertified: t('trustCertified'),
        }}
      />

      <ServicesHighlight
        services={services}
        locale={locale}
        title={t('servicesTitle')}
        subtitle={t('servicesSubtitle')}
      />

      <WhyChooseUs
        title={t('whyTitle')}
        subtitle={t('whySubtitle')}
      />

      <StatsSection />

      <TeamPreview
        members={teamMembers}
        locale={locale}
        title={t('teamTitle')}
        subtitle={t('teamSubtitle')}
      />

      <ReviewsSection
        reviews={[]}
        rating={4.9}
        totalRatings={247}
        placeId={null}
        title={t('reviewsTitle')}
      />

      <GalleryTeaser
        items={gallery}
        title={t('galleryTitle')}
        subtitle={t('gallerySubtitle')}
      />

      <BookingCTA
        phone={phone}
        whatsapp={whatsapp}
        title={t('ctaTitle')}
        subtitle={t('ctaSubtitle')}
        bookLabel={tCommon('bookNow')}
        callLabel={tCommon('callUs')}
        whatsappLabel={tCommon('whatsapp')}
      />

      <ContactStrip
        address={address}
        phone={phone}
        email={email}
        hours={hours}
      />
    </>
  )
}
