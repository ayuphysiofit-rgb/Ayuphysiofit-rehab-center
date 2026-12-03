import { cn } from '@/lib/utils'
import { AnimateIn } from './AnimateIn'

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  className?: string
  titleClassName?: string
  light?: boolean  // white text for dark backgrounds
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className,
  titleClassName,
  light = false,
}: SectionHeaderProps) {
  return (
    <div className={cn(align === 'center' && 'text-center', className)}>
      {eyebrow && (
        <AnimateIn delay={0}>
          <span className={cn(
            'inline-block text-xs font-semibold uppercase tracking-widest mb-3 px-3 py-1 rounded-full',
            light
              ? 'bg-white/15 text-white'
              : 'bg-brand-primary-muted text-brand-primary'
          )}>
            {eyebrow}
          </span>
        </AnimateIn>
      )}
      <AnimateIn delay={0.05}>
        <h2 className={cn(
          'font-heading text-3xl sm:text-4xl lg:text-5xl',
          light ? 'text-white' : 'text-brand-text',
          titleClassName,
        )}>
          {title}
        </h2>
      </AnimateIn>
      {subtitle && (
        <AnimateIn delay={0.1}>
          <p className={cn(
            'mt-4 max-w-2xl text-lg leading-relaxed',
            align === 'center' && 'mx-auto',
            light ? 'text-white/70' : 'text-brand-text-muted',
          )}>
            {subtitle}
          </p>
        </AnimateIn>
      )}
    </div>
  )
}
