import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'

// Inline SVGs for brand icons not in lucide-react
const IconInstagram = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
  </svg>
)

const IconFacebook = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
)

const IconYoutube = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden>
    <path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/>
  </svg>
)

const IconWhatsApp = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
)

const QUICK_LINKS = [
  { key: 'home',         href: '/'             },
  { key: 'about',        href: '/about'         },
  { key: 'team',         href: '/team'          },
  { key: 'blog',         href: '/blog'          },
  { key: 'faq',          href: '/faq'           },
  { key: 'contact',      href: '/contact'       },
]

const SERVICE_LINKS = [
  { label: 'Orthopedic & Sports',    href: '/services#orthopedic' },
  { label: 'Neuro Rehabilitation',   href: '/services#neuro'      },
  { label: 'Pediatric Therapy',      href: '/services#pediatric'  },
  { label: 'Geriatric Care',         href: '/services#geriatric'  },
  { label: 'Home Visits',            href: '/services#home-visit' },
  { label: 'Online Consultations',   href: '/services#online'     },
]

export function Footer() {
  const t  = useTranslations('footer')
  const tn = useTranslations('nav')
  const ts = useTranslations('site')

  return (
    <footer className="bg-brand-surface-dark text-white">
      {/* ── Main footer ── */}
      <div className="container-site py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand column */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-9 w-9 rounded-xl gradient-brand flex items-center justify-center text-white font-heading font-bold text-lg">
              A
            </div>
            <div className="leading-tight">
              <span className="block font-heading font-semibold text-white text-sm">
                Ayushman Physiofit
              </span>
              <span className="block text-white/50 text-[0.65rem] tracking-widest uppercase">
                Rehab Center
              </span>
            </div>
          </div>
          <p className="text-white/60 text-sm leading-relaxed mb-5">
            {t('tagline')}
          </p>
          {/* Social links */}
          <div className="flex gap-3">
            {[
              { Icon: IconInstagram, href: '#', label: 'Instagram' },
              { Icon: IconFacebook,  href: '#', label: 'Facebook'  },
              { Icon: IconYoutube,   href: '#', label: 'YouTube'   },
              { Icon: IconWhatsApp,  href: 'https://wa.me/91XXXXXXXXXX', label: 'WhatsApp' },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="h-9 w-9 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-brand-primary hover:text-white transition-colors"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="font-heading font-semibold text-white text-sm uppercase tracking-widest mb-4">
            {t('quickLinks')}
          </h3>
          <ul className="space-y-2.5">
            {QUICK_LINKS.map(({ key, href }) => (
              <li key={key}>
                <Link
                  href={href}
                  className="text-white/60 text-sm hover:text-white transition-colors"
                >
                  {tn(key as Parameters<typeof tn>[0])}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-heading font-semibold text-white text-sm uppercase tracking-widest mb-4">
            {t('services')}
          </h3>
          <ul className="space-y-2.5">
            {SERVICE_LINKS.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="text-white/60 text-sm hover:text-white transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-heading font-semibold text-white text-sm uppercase tracking-widest mb-4">
            {t('getInTouch')}
          </h3>
          <ul className="space-y-3">
            <li>
              <a
                href={`tel:${ts('phone')}`}
                className="flex items-start gap-3 text-white/60 text-sm hover:text-white transition-colors"
              >
                <Phone size={15} className="mt-0.5 flex-shrink-0 text-brand-primary-light" />
                {ts('phone')}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${ts('email')}`}
                className="flex items-start gap-3 text-white/60 text-sm hover:text-white transition-colors"
              >
                <Mail size={15} className="mt-0.5 flex-shrink-0 text-brand-primary-light" />
                {ts('email')}
              </a>
            </li>
            <li className="flex items-start gap-3 text-white/60 text-sm">
              <MapPin size={15} className="mt-0.5 flex-shrink-0 text-brand-primary-light" />
              {ts('address')}
            </li>
            <li className="flex items-start gap-3 text-white/60 text-sm">
              <Clock size={15} className="mt-0.5 flex-shrink-0 text-brand-primary-light" />
              {ts('hours')}
            </li>
          </ul>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/10">
        <div className="container-site py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-white/40 text-xs">
          <p>
            {/* Update year on each annual deployment */}
            © 2026 Ayushman Physiofit Rehab Center. {t('rights')}
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-white transition-colors">{t('privacy')}</Link>
            <Link href="/terms"   className="hover:text-white transition-colors">{t('terms')}</Link>
            <Link
              href="/staff"
              className="hover:text-white/70 transition-colors"
              rel="nofollow"
            >
              {t('staffLogin')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
