import { CheckCircle2, Award, Clock, Heart, MapPin, Video, Users, Stethoscope } from 'lucide-react'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { StaggerIn } from '@/components/shared/AnimateIn'

const WHY_ITEMS = [
  { icon: Award,        title: 'Qualified Therapists',       desc: 'All therapists are BPT/MPT certified with years of clinical experience.' },
  { icon: Stethoscope,  title: 'Evidence-Based Treatment',   desc: 'Our protocols are grounded in the latest physiotherapy research.' },
  { icon: Heart,        title: 'Personalised Care',          desc: 'Every treatment plan is tailored to your specific goals and lifestyle.' },
  { icon: Clock,        title: 'Flexible Appointments',      desc: 'Morning, evening, and weekend slots available to fit your schedule.' },
  { icon: MapPin,       title: 'Home Visits Available',       desc: 'Expert care delivered to your doorstep across our service area.' },
  { icon: Video,        title: 'Online Consultations',       desc: 'Quality physiotherapy guidance via video — from wherever you are.' },
  { icon: Users,        title: 'Family-Centred Approach',    desc: 'We involve your family in your recovery journey, every step of the way.' },
  { icon: CheckCircle2, title: 'Telugu & English Spoken',    desc: 'Communicate comfortably in your preferred language with our team.' },
]

interface WhyChooseUsProps { title: string; subtitle: string }

export function WhyChooseUs({ title, subtitle }: WhyChooseUsProps) {
  return (
    <section className="section-padding bg-brand-surface">
      <div className="container-site">
        <SectionHeader eyebrow="Why Choose Us" title={title} subtitle={subtitle} className="mb-12" />

        <StaggerIn className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5" staggerDelay={0.06}>
          {WHY_ITEMS.map(({ icon: Icon, title: t, desc }) => (
            <div key={t} className="flex flex-col gap-3 p-5 bg-white rounded-2xl shadow-soft border border-brand-border/50 hover:border-brand-primary/30 hover:shadow-card transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-brand-primary-muted flex items-center justify-center">
                <Icon size={20} className="text-brand-primary" />
              </div>
              <h3 className="font-semibold text-brand-text text-sm leading-tight">{t}</h3>
              <p className="text-brand-text-muted text-xs leading-relaxed">{desc}</p>
            </div>
          ))}
        </StaggerIn>
      </div>
    </section>
  )
}
