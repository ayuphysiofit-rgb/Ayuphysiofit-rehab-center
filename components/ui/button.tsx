import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none',
  {
    variants: {
      variant: {
        default:
          'bg-brand-primary text-white rounded-full hover:bg-brand-primary-dark active:scale-[0.98] shadow-sm',
        secondary:
          'bg-brand-secondary text-white rounded-full hover:bg-brand-secondary-dark active:scale-[0.98] shadow-sm',
        accent:
          'bg-brand-accent text-white rounded-full hover:opacity-90 active:scale-[0.98] shadow-sm',
        outline:
          'border-2 border-brand-primary text-brand-primary bg-transparent rounded-full hover:bg-brand-primary-muted active:scale-[0.98]',
        ghost:
          'text-brand-primary bg-transparent rounded-lg hover:bg-brand-primary-muted',
        link:
          'text-brand-primary underline-offset-4 hover:underline p-0 h-auto',
        white:
          'bg-white text-brand-primary rounded-full hover:bg-brand-primary-muted active:scale-[0.98] shadow-sm',
        'outline-white':
          'border-2 border-white text-white bg-transparent rounded-full hover:bg-white/10 active:scale-[0.98]',
      },
      size: {
        sm:      'h-9 px-4 text-sm',
        default: 'h-11 px-6 text-base',
        lg:      'h-13 px-8 text-lg',
        xl:      'h-15 px-10 text-xl',
        icon:    'h-10 w-10',
        'icon-lg': 'h-12 w-12',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
