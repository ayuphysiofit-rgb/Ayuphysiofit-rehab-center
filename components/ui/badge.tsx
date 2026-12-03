import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full font-medium transition-colors',
  {
    variants: {
      variant: {
        default:   'bg-brand-primary-muted text-brand-primary-dark text-xs px-3 py-1',
        secondary: 'bg-brand-secondary-light text-brand-secondary-dark text-xs px-3 py-1',
        accent:    'bg-brand-accent-light text-brand-accent text-xs px-3 py-1',
        outline:   'border border-brand-border text-brand-text-muted text-xs px-3 py-1',
        trust:     'bg-white text-brand-text shadow-card rounded-2xl px-4 py-3 text-sm font-semibold',
      },
    },
    defaultVariants: { variant: 'default' },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
