import Link from 'next/link'
import { Activity, Brain, Baby, Heart, Home, Video, ArrowRight } from 'lucide-react'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { AnimateIn, StaggerIn } from '@/components/shared/AnimateIn'
import { Button } from '@/components/ui/button'
import type { Service } from '@/lib/types/supabase'

const ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Activity, Brain, Baby, Heart, Home, Video,
}
const CATEGORY_COLORS: Record<string, string> = {
  orthopedic: 'bg-blue-50   text-blue-600   group-hover:bg-blue-100',
  neuro:      'bg-purple-50 text-purple-600 group-hover:bg-purple-100',
  pediatric:  'bg-pink-50   text-pink-500   group-hover:bg-pink-100',
  geriatric:  'bg-rose-50   text-rose-500   group-hover:bg-rose-100',
  home_visit: 'bg-amber-50  text-amber-600  group-hover:bg-amber-100',
  online:     'bg-teal-50   text-teal-600   group-hover:bg-teal-100',
}
const CATEGORY_ICONS: Record<string, string> = {
  orthopedic: 'Activity', neuro: 'Brain', pediatric: 'Baby',
  geriatric: 'Heart', home_visit: 'Home', online: 'Video',
}

interface ServicesHighlightProps {
  services: Service[]
  locale: string
  title: string
  subtitle: string
}

export function ServicesHighlight({ services, locale, title, subtitle }: ServicesHighlightProps) {
  return (
    <section className="section-padding bg-brand-surface-alt">
      <div className="container-site">
        <SectionHeader eyebrow="What We Treat" title={title} subtitle={subtitle} className="mb-12" />

        <StaggerIn className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.07}>
          {services.map((s) => {
            const name = locale === 'te' ? (s.name_te ?? s.name_en) : s.name_en
            const desc = locale === 'te' ? (s.description_te ?? s.description_en) : s.description_en
            const iconName = s.icon ?? CATEGORY_ICONS[s.category] ?? 'Activity'
            const Icon = ICONS[iconName] ?? Activity
            const colorCls = CATEGORY_COLORS[s.category] ?? CATEGORY_COLORS.orthopedic

            return (
              <Link
                key={s.id}
                href={`/services#${s.slug}`}
                className="group bg-white rounded-2xl p-6 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1 flex flex-col gap-4"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${colorCls}`}>
                  <Icon size={22} />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading text-lg text-brand-text mb-2 group-hover:text-brand-primary transition-colors">
                    {name}
                  </h3>
                  {desc && (
                    <p className="text-brand-text-muted text-sm leading-relaxed line-clamp-3">
                      {desc}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-1 text-brand-primary text-sm font-medium">
                  Learn more <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            )
          })}
        </StaggerIn>

        <AnimateIn delay={0.3} className="text-center mt-10">
          <Button asChild variant="outline" size="lg">
            <Link href="/services">View all services</Link>
          </Button>
        </AnimateIn>
      </div>
    </section>
  )
}
