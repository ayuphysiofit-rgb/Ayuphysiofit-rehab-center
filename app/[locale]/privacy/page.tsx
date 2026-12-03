import { getTranslations, setRequestLocale } from 'next-intl/server'
import { AnimateIn } from '@/components/shared/AnimateIn'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'site' })
  return { title: `Privacy Policy | ${t('name')}` }
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <section className="section-padding bg-brand-surface">
      <div className="container-site max-w-3xl mx-auto">
        <AnimateIn direction="up">
          <h1 className="font-heading text-3xl sm:text-4xl text-brand-text mb-2">Privacy Policy</h1>
          <p className="text-brand-text-muted text-sm mb-10">Last updated: January 2026</p>

          <div className="prose prose-sm sm:prose max-w-none prose-headings:font-heading prose-headings:text-brand-text prose-p:text-brand-text-muted prose-p:leading-relaxed prose-li:text-brand-text-muted">
            <h2>1. Information We Collect</h2>
            <p>When you use our website or book an appointment, we may collect the following information:</p>
            <ul>
              <li>Name, phone number, and email address</li>
              <li>Appointment history and medical condition notes (only with your consent)</li>
              <li>Payment information (processed securely by Razorpay — we do not store card details)</li>
              <li>Usage data collected via analytics (anonymised)</li>
            </ul>

            <h2>2. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Confirm and manage your appointments</li>
              <li>Send appointment reminders via SMS or WhatsApp</li>
              <li>Provide continuity of care across appointments</li>
              <li>Improve our website and services</li>
              <li>Comply with applicable legal obligations</li>
            </ul>

            <h2>3. Data Sharing</h2>
            <p>We do not sell, rent, or share your personal information with third parties except:</p>
            <ul>
              <li>Our technology partners (Supabase for data storage, Razorpay for payments, MSG91 for SMS) — all governed by their own privacy policies</li>
              <li>As required by law or regulation</li>
            </ul>

            <h2>4. Data Security</h2>
            <p>We use industry-standard security measures including encrypted connections (HTTPS), Row Level Security on our database, and restricted staff access. Medical notes and reports are stored in private, access-controlled storage.</p>

            <h2>5. Your Rights</h2>
            <p>You have the right to:</p>
            <ul>
              <li>Access the personal data we hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data (where legally permitted)</li>
              <li>Withdraw consent for communications at any time</li>
            </ul>
            <p>To exercise these rights, contact us at <a href="mailto:info@ayushmanphysiofit.com" className="text-brand-primary">info@ayushmanphysiofit.com</a>.</p>

            <h2>6. Cookies</h2>
            <p>Our website uses minimal cookies necessary for functionality (session management). We do not use advertising or tracking cookies.</p>

            <h2>7. Changes to This Policy</h2>
            <p>We may update this policy from time to time. The latest version will always be available on this page.</p>

            <h2>8. Contact</h2>
            <p>For any privacy-related questions, please contact us at <a href="mailto:info@ayushmanphysiofit.com" className="text-brand-primary">info@ayushmanphysiofit.com</a> or call us at the number on our contact page.</p>
          </div>
        </AnimateIn>
      </div>
    </section>
  )
}
