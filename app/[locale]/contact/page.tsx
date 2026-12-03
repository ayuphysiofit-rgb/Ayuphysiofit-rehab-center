import { getTranslations, setRequestLocale } from 'next-intl/server'
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react'
import { AnimateIn, StaggerIn } from '@/components/shared/AnimateIn'
import { SectionHeader } from '@/components/shared/SectionHeader'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'site' })
  return {
    title: `Contact Us | ${t('name')}`,
    description: 'Get in touch with Ayushman Physiofit Rehab Center. Call, WhatsApp, or send us a message.',
  }
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const tSite = await getTranslations({ locale, namespace: 'site' })

  const phone = tSite('phone')
  const whatsapp = tSite('whatsapp')
  const email = tSite('email')
  const address = tSite('address')
  const hours = tSite('hours')
  const mapsUrl = tSite('googleMapsUrl')

  const CONTACT_ITEMS = [
    { icon: MapPin,  label: 'Address', value: address,  href: mapsUrl },
    { icon: Phone,   label: 'Phone',   value: phone,    href: `tel:${phone.replace(/\s/g, '')}` },
    { icon: MessageCircle, label: 'WhatsApp', value: whatsapp, href: `https://wa.me/${whatsapp.replace(/\D/g, '')}` },
    { icon: Mail,    label: 'Email',   value: email,    href: `mailto:${email}` },
    { icon: Clock,   label: 'Hours',   value: hours,    href: null },
  ]

  return (
    <>
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-teal-900 via-brand-primary to-teal-600 overflow-hidden">
        <div aria-hidden className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/5 blur-3xl pointer-events-none" />
        <div className="container-site relative z-10 text-white text-center">
          <AnimateIn direction="up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-xs font-semibold uppercase tracking-widest mb-6 border border-white/20">
              We're Here for You
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl mb-4">Get in Touch</h1>
            <p className="text-white/80 text-lg max-w-xl mx-auto">
              Have a question or want to book an appointment? Reach out — we'll respond within a few hours.
            </p>
          </AnimateIn>
        </div>
        <div className="absolute bottom-0 inset-x-0" aria-hidden>
          <svg viewBox="0 0 1440 48" fill="none" className="w-full block">
            <path d="M0 48L1440 48L1440 24C1200 48 960 0 720 0C480 0 240 48 0 24L0 48Z" fill="#FFFDF9" />
          </svg>
        </div>
      </section>

      {/* Contact info + form */}
      <section className="section-padding bg-brand-surface">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-12 items-start">

            {/* Left — info */}
            <div>
              <SectionHeader
                eyebrow="Contact"
                title="Reach Us Anytime"
                subtitle="We're available six days a week. Call, WhatsApp, or drop us a message."
                align="left"
                className="mb-8"
              />
              <StaggerIn className="space-y-4" staggerDelay={0.07}>
                {CONTACT_ITEMS.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-brand-primary-muted flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-brand-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-brand-text-muted uppercase tracking-wide mb-0.5">{label}</p>
                      {href ? (
                        <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="text-brand-text hover:text-brand-primary transition-colors font-medium">
                          {value}
                        </a>
                      ) : (
                        <p className="text-brand-text font-medium">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </StaggerIn>

              {/* Quick action buttons */}
              <AnimateIn delay={0.3} className="mt-8 flex gap-3 flex-wrap">
                <a
                  href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`}
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 bg-green-500 hover:bg-green-600 text-white rounded-xl text-sm font-semibold transition-colors"
                >
                  <MessageCircle size={16} /> WhatsApp Us
                </a>
                <a
                  href={`tel:${phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-2 px-5 py-2.5 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-xl text-sm font-semibold transition-colors"
                >
                  <Phone size={16} /> Call Us
                </a>
              </AnimateIn>
            </div>

            {/* Right — contact form shell (Phase 4 wires it up) */}
            <AnimateIn delay={0.1}>
              <div className="bg-white rounded-3xl shadow-soft border border-brand-border/40 p-8">
                <h2 className="font-heading text-xl text-brand-text mb-6">Send a Message</h2>
                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-brand-text-muted mb-1.5">Your Name</label>
                      <input disabled placeholder="Ravi Kumar" className="w-full px-4 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm text-brand-text-muted cursor-not-allowed" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-brand-text-muted mb-1.5">Phone Number</label>
                      <input disabled placeholder="+91 98765 43210" className="w-full px-4 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm text-brand-text-muted cursor-not-allowed" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-brand-text-muted mb-1.5">Email (optional)</label>
                    <input disabled placeholder="ravi@example.com" className="w-full px-4 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm text-brand-text-muted cursor-not-allowed" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-brand-text-muted mb-1.5">Message</label>
                    <textarea disabled rows={4} placeholder="How can we help you?" className="w-full px-4 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-sm text-brand-text-muted cursor-not-allowed resize-none" />
                  </div>
                  <div className="p-3 bg-brand-primary-muted rounded-xl text-xs text-brand-primary-dark text-center">
                    Contact form will be active in Phase 4. For now, please WhatsApp or call us directly.
                  </div>
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="section-padding bg-brand-surface-alt">
        <div className="container-site">
          <SectionHeader eyebrow="Location" title="Find Us" className="mb-8" />
          <AnimateIn>
            <div className="rounded-3xl overflow-hidden shadow-soft border border-brand-border/40 aspect-[16/7] bg-brand-primary-muted flex items-center justify-center">
              <div className="text-center text-brand-primary/40 space-y-2">
                <MapPin size={40} className="mx-auto" />
                <p className="text-sm">Google Maps embed</p>
                <p className="text-xs opacity-60">Configure your Google Maps embed URL in settings</p>
                <a
                  href={mapsUrl}
                  target="_blank" rel="noopener noreferrer"
                  className="inline-block mt-2 text-xs text-brand-primary hover:underline"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>
    </>
  )
}
