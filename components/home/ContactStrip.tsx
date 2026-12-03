import { MapPin, Phone, Clock, Mail } from 'lucide-react'
import { AnimateIn } from '@/components/shared/AnimateIn'

interface ContactStripProps {
  address: string
  phone: string
  email: string
  hours: string
}

const items = (props: ContactStripProps) => [
  { icon: MapPin,  label: 'Address', value: props.address },
  { icon: Phone,   label: 'Phone',   value: props.phone,  href: `tel:${props.phone.replace(/\s/g, '')}` },
  { icon: Mail,    label: 'Email',   value: props.email,  href: `mailto:${props.email}` },
  { icon: Clock,   label: 'Hours',   value: props.hours },
]

export function ContactStrip(props: ContactStripProps) {
  const list = items(props)
  return (
    <section className="bg-brand-text py-10">
      <div className="container-site">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {list.map(({ icon: Icon, label, value, href }, i) => (
            <AnimateIn key={label} delay={i * 0.08} direction="up">
              <div className="flex gap-3 items-start">
                <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon size={16} className="text-brand-secondary" />
                </div>
                <div>
                  <p className="text-white/50 text-xs mb-0.5">{label}</p>
                  {href ? (
                    <a href={href} className="text-white text-sm hover:text-brand-secondary transition-colors">
                      {value}
                    </a>
                  ) : (
                    <p className="text-white text-sm">{value}</p>
                  )}
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  )
}
