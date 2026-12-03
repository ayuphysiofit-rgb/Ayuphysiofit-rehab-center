'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowRight, Phone, Star, Shield, Clock, Users } from 'lucide-react'

interface HeroProps {
  headline: string
  sub: string
  ctaBook: string
  ctaCall: string
  badges: { trustRating: string; trustYears: string; trustPatients: string; trustCertified: string }
  phone: string
}

const TRUST = [
  { icon: Star,   key: 'trustRating',    color: 'text-brand-secondary' },
  { icon: Clock,  key: 'trustYears',     color: 'text-white'           },
  { icon: Users,  key: 'trustPatients',  color: 'text-brand-accent'    },
  { icon: Shield, key: 'trustCertified', color: 'text-green-300'       },
] as const

const FLOAT_CARDS = [
  { key: 'trustRating',    pos: 'top-6 left-6',       icon: Star,   color: 'text-brand-secondary' },
  { key: 'trustYears',     pos: 'top-1/3 -left-10',   icon: Clock,  color: 'text-brand-primary'   },
  { key: 'trustPatients',  pos: 'bottom-20 -right-6', icon: Users,  color: 'text-brand-accent'    },
  { key: 'trustCertified', pos: 'bottom-4 left-16',   icon: Shield, color: 'text-green-600'       },
] as const

export function Hero({ headline, sub, ctaBook, ctaCall, badges, phone }: HeroProps) {
  const lines = headline.split('\n')

  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-gradient-to-br from-teal-900 via-brand-primary to-teal-600">
      {/* Decorative circles */}
      <div aria-hidden className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-white/5 blur-3xl pointer-events-none" />
      <div aria-hidden className="absolute bottom-10 -left-20 w-96 h-96 rounded-full bg-brand-secondary/10 blur-3xl pointer-events-none" />

      <div className="container-site relative z-10 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left — copy */}
          <div className="text-white">
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 text-white/90 text-xs font-semibold uppercase tracking-widest mb-6 backdrop-blur-sm border border-white/20">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Accepting New Patients
              </span>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-heading leading-tight mb-6 text-balance"
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              {lines.map((line, i) => (
                <span key={i}>
                  {i > 0 && <br />}
                  {i === 1
                    ? <span className="text-brand-secondary-light">{line}</span>
                    : line}
                </span>
              ))}
            </motion.h1>

            <motion.p
              className="text-lg text-white/80 leading-relaxed mb-8 max-w-lg"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              {sub}
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4 mb-10"
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
            >
              <Button asChild size="lg" variant="white" className="font-semibold">
                <Link href="/book">
                  {ctaBook} <ArrowRight size={18} />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline-white">
                <a href={`tel:${phone}`}>
                  <Phone size={18} /> {ctaCall}
                </a>
              </Button>
            </motion.div>

            {/* Trust strip */}
            <motion.div
              className="flex flex-wrap gap-5"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {TRUST.map(({ icon: Icon, key, color }) => (
                <div key={key} className="flex items-center gap-2 text-white/80">
                  <Icon size={15} className={color} />
                  <span className="text-sm font-medium">{badges[key]}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — card composition */}
          <div className="relative hidden lg:block" aria-hidden>
            <motion.div
              className="rounded-3xl overflow-hidden aspect-[4/5] bg-white/10 border border-white/20 shadow-2xl flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="flex flex-col items-center gap-3 text-white/40">
                <Shield size={36} className="text-white/30" />
                <p className="text-sm">Upload clinic photo</p>
                <p className="text-xs opacity-60">Staff → Site Editor → Gallery</p>
              </div>
            </motion.div>

            {/* Floating badge cards */}
            {FLOAT_CARDS.map(({ key, pos, icon: Icon, color }, i) => (
              <motion.div
                key={key}
                className={`absolute ${pos} glass rounded-2xl px-4 py-3 shadow-card flex items-center gap-3`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
              >
                <div className="w-9 h-9 rounded-xl bg-brand-primary-muted flex items-center justify-center">
                  <Icon size={18} className={color} />
                </div>
                <span className="text-sm font-semibold text-brand-text whitespace-nowrap">
                  {badges[key]}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 inset-x-0" aria-hidden>
        <svg viewBox="0 0 1440 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full block">
          <path d="M0 56L1440 56L1440 28C1200 56 960 0 720 0C480 0 240 56 0 28L0 56Z" fill="#FFFDF9" />
        </svg>
      </div>
    </section>
  )
}
