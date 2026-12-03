'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { cn } from '@/lib/utils'

interface StatCounterProps {
  value: number
  suffix?: string
  prefix?: string
  label: string
  duration?: number
  className?: string
  valueClassName?: string
}

export function StatCounter({
  value,
  suffix = '',
  prefix = '',
  label,
  duration = 1800,
  className,
  valueClassName,
}: StatCounterProps) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    const start     = 0
    const steps     = 60
    const increment = value / steps
    let current     = start
    let step        = 0

    const timer = setInterval(() => {
      step++
      // Ease-out: start fast, slow down
      const progress = step / steps
      const eased    = 1 - Math.pow(1 - progress, 3)
      current        = Math.round(value * eased)
      setCount(current)

      if (step >= steps) {
        setCount(value)
        clearInterval(timer)
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [inView, value, duration])

  return (
    <div ref={ref} className={cn('text-center', className)}>
      <div className={cn(
        'font-heading text-4xl lg:text-5xl font-normal leading-none mb-2',
        'text-brand-primary',
        valueClassName,
      )}>
        {prefix}{count.toLocaleString()}{suffix}
      </div>
      <p className="text-brand-text-muted text-sm font-medium">{label}</p>
    </div>
  )
}
