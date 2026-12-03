'use client'

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Menu, X, ChevronDown, Phone, MessageCircle,
  Activity, Brain, Baby, Heart, Home, Video, Globe,
} from 'lucide-react'

// ─── Service dropdown items ────────────────────────────────────────────────
const SERVICE_ITEMS = [
  { key: 'orthopedic', href: '/services#orthopedic', Icon: Activity,  color: 'text-blue-600'   },
  { key: 'neuro',      href: '/services#neuro',      Icon: Brain,     color: 'text-purple-600' },
  { key: 'pediatric',  href: '/services#pediatric',  Icon: Baby,      color: 'text-pink-500'   },
  { key: 'geriatric',  href: '/services#geriatric',  Icon: Heart,     color: 'text-rose-500'   },
  { key: 'homeVisit',  href: '/services#home-visit', Icon: Home,      color: 'text-amber-600'  },
  { key: 'online',     href: '/services#online',     Icon: Video,     color: 'text-teal-600'   },
] as const

// ─── Desktop nav links ─────────────────────────────────────────────────────
type NavLink = { key: string; href: string; hasDropdown?: boolean }
const NAV_LINKS: NavLink[] = [
  { key: 'home',     href: '/'         },
  { key: 'about',    href: '/about'    },
  { key: 'services', href: '/services', hasDropdown: true },
  { key: 'team',     href: '/team'     },
  { key: 'blog',     href: '/blog'     },
  { key: 'contact',  href: '/contact'  },
]

export function Navbar() {
  const t      = useTranslations('nav')
  const locale = useLocale()
  const pathname = usePathname()

  const [scrolled,       setScrolled]       = useState(false)
  const [mobileOpen,     setMobileOpen]     = useState(false)
  const [servicesOpen,   setServicesOpen]   = useState(false)
  const [mobileServices, setMobileServices] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false) }, [pathname])

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const otherLocale   = locale === 'en' ? 'te' : 'en'
  const otherLabel    = locale === 'en' ? 'తెలుగు' : 'English'
  const switchLocaleHref = pathname.startsWith('/te')
    ? pathname.slice(3) || '/'
    : `/te${pathname}`

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' || pathname === '/en'
      : pathname.startsWith(href)

  return (
    <>
      <header
        className={cn(
          'fixed top-0 inset-x-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-nav'
            : 'bg-white'
        )}
      >
        <div className="container-site">
          <div className="flex h-18 items-center justify-between gap-4" style={{ height: '4.5rem' }}>

            {/* ── Logo ── */}
            <Link
              href="/"
              className="flex-shrink-0 flex items-center gap-2 group"
              aria-label="Ayushman Physiofit — home"
            >
              {/* Placeholder logo — replace with <Image src="/logo.svg"> once brand is ready */}
              <div
                aria-hidden
                className="h-9 w-9 rounded-xl gradient-brand flex items-center justify-center text-white font-heading font-bold text-lg shadow-soft"
              >
                A
              </div>
              <div className="leading-tight">
                <span className="block font-heading font-semibold text-brand-text text-sm tracking-tight leading-4">
                  Ayushman Physiofit
                </span>
                <span className="block text-brand-text-muted text-[0.65rem] leading-3 tracking-widest uppercase">
                  Rehab Center
                </span>
              </div>
            </Link>

            {/* ── Desktop nav ── */}
            <nav
              aria-label="Main navigation"
              className="hidden lg:flex items-center gap-1"
            >
              {NAV_LINKS.map(({ key, href, hasDropdown }) =>
                hasDropdown ? (
                  <div key={key} className="relative" ref={dropdownRef}>
                    <button
                      onClick={() => setServicesOpen(o => !o)}
                      onKeyDown={e => e.key === 'Escape' && setServicesOpen(false)}
                      aria-expanded={servicesOpen}
                      aria-haspopup="true"
                      className={cn(
                        'flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                        'hover:bg-brand-primary-muted hover:text-brand-primary',
                        isActive(href) ? 'text-brand-primary' : 'text-brand-text-muted'
                      )}
                    >
                      {t(key)}
                      <ChevronDown
                        size={14}
                        className={cn('transition-transform duration-200', servicesOpen && 'rotate-180')}
                      />
                    </button>

                    {/* Services mega-dropdown */}
                    {servicesOpen && (
                      <div
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[480px] bg-white rounded-2xl shadow-card border border-brand-border p-5 grid grid-cols-2 gap-2"
                        role="menu"
                      >
                        <div className="col-span-2 mb-2 pb-2 border-b border-brand-border">
                          <p className="text-xs font-semibold uppercase tracking-widest text-brand-text-muted">
                            {t('servicesMenu.title')}
                          </p>
                        </div>
                        {SERVICE_ITEMS.map(({ key: sKey, href: sHref, Icon, color }) => (
                          <Link
                            key={sKey}
                            href={sHref}
                            onClick={() => setServicesOpen(false)}
                            role="menuitem"
                            className="flex items-start gap-3 p-3 rounded-xl hover:bg-brand-primary-muted group transition-colors"
                          >
                            <Icon size={18} className={cn('mt-0.5 flex-shrink-0', color)} />
                            <div>
                              <p className="text-sm font-semibold text-brand-text group-hover:text-brand-primary leading-tight">
                                {t(`servicesMenu.${sKey}`)}
                              </p>
                              <p className="text-xs text-brand-text-muted mt-0.5 leading-snug">
                                {t(`servicesMenu.${sKey}Desc`)}
                              </p>
                            </div>
                          </Link>
                        ))}
                        <div className="col-span-2 mt-2 pt-2 border-t border-brand-border">
                          <Link
                            href="/services"
                            onClick={() => setServicesOpen(false)}
                            className="text-sm font-medium text-brand-primary hover:underline"
                          >
                            View all services →
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={key}
                    href={href}
                    className={cn(
                      'px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                      'hover:bg-brand-primary-muted hover:text-brand-primary',
                      isActive(href) ? 'text-brand-primary' : 'text-brand-text-muted'
                    )}
                  >
                    {t(key)}
                  </Link>
                )
              )}
            </nav>

            {/* ── Right side: lang toggle + CTA ── */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href={switchLocaleHref}
                aria-label={`Switch to ${otherLabel}`}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-brand-text-muted hover:bg-brand-primary-muted hover:text-brand-primary transition-colors"
              >
                <Globe size={15} />
                {otherLabel}
              </Link>
              <Button asChild size="default">
                <Link href="/book">{t('book')}</Link>
              </Button>
            </div>

            {/* ── Mobile: lang + hamburger ── */}
            <div className="flex lg:hidden items-center gap-2">
              <Link
                href={switchLocaleHref}
                aria-label={`Switch to ${otherLabel}`}
                className="p-2 rounded-lg text-brand-text-muted hover:bg-brand-primary-muted"
              >
                <Globe size={18} />
              </Link>
              <button
                onClick={() => setMobileOpen(o => !o)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                className="p-2 rounded-lg text-brand-text hover:bg-brand-primary-muted transition-colors"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Mobile slide-out menu ── */}
      {/* Backdrop */}
      <div
        aria-hidden
        onClick={() => setMobileOpen(false)}
        className={cn(
          'lg:hidden fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300',
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
      />

      {/* Panel */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={cn(
          'lg:hidden fixed top-0 right-0 bottom-0 z-50 w-80 max-w-full bg-white shadow-2xl',
          'flex flex-col transition-transform duration-300 ease-out',
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        {/* Panel header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-brand-border">
          <span className="font-heading font-semibold text-brand-text">Menu</span>
          <button
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="p-2 rounded-lg text-brand-text-muted hover:bg-brand-surface-alt"
          >
            <X size={20} />
          </button>
        </div>

        {/* Panel links */}
        <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto py-4 px-4">
          {NAV_LINKS.map(({ key, href, hasDropdown }) =>
            hasDropdown ? (
              <div key={key}>
                <button
                  onClick={() => setMobileServices(o => !o)}
                  className="w-full flex items-center justify-between px-3 py-3 rounded-xl text-base font-medium text-brand-text hover:bg-brand-primary-muted hover:text-brand-primary transition-colors"
                >
                  {t(key)}
                  <ChevronDown
                    size={16}
                    className={cn('transition-transform duration-200', mobileServices && 'rotate-180')}
                  />
                </button>
                {mobileServices && (
                  <div className="ml-4 mt-1 space-y-1">
                    {SERVICE_ITEMS.map(({ key: sKey, href: sHref, Icon, color }) => (
                      <Link
                        key={sKey}
                        href={sHref}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-brand-text-muted hover:bg-brand-primary-muted hover:text-brand-primary transition-colors"
                      >
                        <Icon size={15} className={color} />
                        {t(`servicesMenu.${sKey}`)}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={key}
                href={href}
                className={cn(
                  'flex items-center px-3 py-3 rounded-xl text-base font-medium transition-colors',
                  isActive(href)
                    ? 'bg-brand-primary-muted text-brand-primary'
                    : 'text-brand-text hover:bg-brand-surface-alt'
                )}
              >
                {t(key)}
              </Link>
            )
          )}
        </nav>

        {/* Panel footer CTAs */}
        <div className="p-4 border-t border-brand-border space-y-3">
          <Button asChild className="w-full" size="lg">
            <Link href="/book">{t('book')}</Link>
          </Button>
          <div className="grid grid-cols-2 gap-2">
            <a
              href="tel:+91XXXXXXXXXX"
              className="flex items-center justify-center gap-2 py-2.5 rounded-full border-2 border-brand-primary text-brand-primary text-sm font-medium hover:bg-brand-primary-muted transition-colors"
            >
              <Phone size={14} /> Call
            </a>
            <a
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 rounded-full bg-green-500 text-white text-sm font-medium hover:bg-green-600 transition-colors"
            >
              <MessageCircle size={14} /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
