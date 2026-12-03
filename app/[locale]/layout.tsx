import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server'
import {
  DM_Serif_Display,
  DM_Sans,
  Noto_Sans_Telugu,
  Noto_Serif_Telugu,
} from 'next/font/google'
import { routing } from '@/i18n/routing'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { FloatingButtons } from '@/components/layout/FloatingButtons'
import '../globals.css'

// ─── Fonts ────────────────────────────────────────────────────────────────
const dmSerifDisplay = DM_Serif_Display({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-dm-serif',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const notoSansTelugu = Noto_Sans_Telugu({
  subsets: ['telugu'],
  variable: '--font-noto-sans-telugu',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const notoSerifTelugu = Noto_Serif_Telugu({
  weight: ['400', '700'],
  subsets: ['telugu'],
  variable: '--font-noto-serif-telugu',
  display: 'swap',
})

const fontVars = [
  dmSerifDisplay.variable,
  dmSans.variable,
  notoSansTelugu.variable,
  notoSerifTelugu.variable,
].join(' ')

// ─── Metadata ─────────────────────────────────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'site' })
  return {
    title: {
      default: t('name'),
      template: `%s | ${t('name')}`,
    },
    description: t('description'),
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://localhost:3000'),
  }
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

// ─── Layout ───────────────────────────────────────────────────────────────
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound()
  }

  // Enable static rendering for this locale
  setRequestLocale(locale)

  const messages = await getMessages()

  return (
    <html
      lang={locale}
      className={`${fontVars} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-brand-surface">
        <NextIntlClientProvider messages={messages}>
          <Navbar />
          <main id="main-content" className="flex-1 pt-[4.5rem]">
            {children}
          </main>
          <Footer />
          <FloatingButtons />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
