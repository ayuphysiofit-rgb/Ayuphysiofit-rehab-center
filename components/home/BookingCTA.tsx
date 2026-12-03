import Link from 'next/link'
import { Calendar, Phone, MessageCircle } from 'lucide-react'
import { AnimateIn } from '@/components/shared/AnimateIn'
import { Button } from '@/components/ui/button'

interface BookingCTAProps {
  phone: string
  whatsapp: string
  title: string
  subtitle: string
  bookLabel: string
  callLabel: string
  whatsappLabel: string
}

export function BookingCTA({ phone, whatsapp, title, subtitle, bookLabel, callLabel, whatsappLabel }: BookingCTAProps) {
  const waLink = `https://wa.me/${whatsapp.replace(/\D/g, '')}`
  const telLink = `tel:${phone.replace(/\s/g, '')}`

  return (
    <section className="relative overflow-hidden py-20 bg-brand-primary">
      {/* Decorative circles */}
      <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/5 pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-white/5 pointer-events-none" />

      <div className="container-site relative z-10 text-center">
        <AnimateIn direction="up">
          <h2 className="font-heading text-3xl sm:text-4xl text-white mb-4">{title}</h2>
          <p className="text-white/80 text-lg max-w-xl mx-auto mb-10">{subtitle}</p>
        </AnimateIn>

        <AnimateIn delay={0.15} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild variant="white" size="xl">
            <Link href="/book">
              <Calendar size={18} /> {bookLabel}
            </Link>
          </Button>
          <Button asChild variant="outline-white" size="xl">
            <a href={waLink} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} /> {whatsappLabel}
            </a>
          </Button>
          <Button asChild variant="outline-white" size="xl">
            <a href={telLink}>
              <Phone size={18} /> {callLabel}
            </a>
          </Button>
        </AnimateIn>
      </div>
    </section>
  )
}
