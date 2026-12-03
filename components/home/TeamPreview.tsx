import Link from 'next/link'
import Image from 'next/image'
import { User, ArrowRight } from 'lucide-react'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { AnimateIn, StaggerIn } from '@/components/shared/AnimateIn'
import { Button } from '@/components/ui/button'
import type { TeamMember } from '@/lib/types/supabase'

interface TeamPreviewProps {
  members: TeamMember[]
  locale: string
  title: string
  subtitle: string
}

export function TeamPreview({ members, locale, title, subtitle }: TeamPreviewProps) {
  const preview = members.slice(0, 4)

  return (
    <section className="section-padding bg-brand-surface">
      <div className="container-site">
        <SectionHeader eyebrow="Our Team" title={title} subtitle={subtitle} className="mb-12" />

        <StaggerIn className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.07}>
          {preview.map((m) => {
            const name = locale === 'te' ? (m.name_te ?? m.name_en) : m.name_en
            const role = locale === 'te' ? (m.role_te ?? m.role_en) : m.role_en

            return (
              <div key={m.id} className="group text-center">
                {/* Photo */}
                <div className="relative mx-auto w-32 h-32 rounded-full overflow-hidden bg-brand-primary-muted mb-4 shadow-soft group-hover:shadow-card transition-shadow">
                  {m.photo_url ? (
                    <Image src={m.photo_url} alt={name} fill className="object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <User size={40} className="text-brand-primary/40" />
                    </div>
                  )}
                </div>
                <h3 className="font-heading text-brand-text font-semibold text-sm leading-tight mb-1">
                  {name}
                </h3>
                {role && (
                  <p className="text-brand-primary text-xs font-medium mb-1">{role}</p>
                )}
                {m.qualifications && (
                  <p className="text-brand-text-muted text-xs">{m.qualifications}</p>
                )}
                {m.languages && m.languages.length > 0 && (
                  <p className="text-brand-text-light text-xs mt-1">
                    {m.languages.join(' · ')}
                  </p>
                )}
              </div>
            )
          })}
        </StaggerIn>

        <AnimateIn delay={0.3} className="text-center mt-10">
          <Button asChild variant="outline" size="lg">
            <Link href="/team">
              Meet the full team <ArrowRight size={16} />
            </Link>
          </Button>
        </AnimateIn>
      </div>
    </section>
  )
}
