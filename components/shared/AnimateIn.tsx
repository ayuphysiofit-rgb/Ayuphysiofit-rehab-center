'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { cn } from '@/lib/utils'

interface AnimateInProps {
  children: React.ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'
  duration?: number
  once?: boolean
}

export function AnimateIn({
  children,
  className,
  delay = 0,
  direction = 'up',
  duration = 0.5,
  once = true,
}: AnimateInProps) {
  const ref  = useRef(null)
  const inView = useInView(ref, { once, margin: '-80px 0px' })

  const offsets = {
    up:    { y: 28,  x: 0 },
    down:  { y: -28, x: 0 },
    left:  { y: 0,   x: 28 },
    right: { y: 0,   x: -28 },
    none:  { y: 0,   x: 0 },
  }

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      initial={{ opacity: 0, ...offsets[direction] }}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  )
}

// Stagger children — wrap a list to have each child animate in sequence
interface StaggerProps {
  children: React.ReactNode
  className?: string
  staggerDelay?: number
  baseDelay?: number
  direction?: AnimateInProps['direction']
}

export function StaggerIn({
  children,
  className,
  staggerDelay = 0.08,
  baseDelay = 0,
  direction = 'up',
}: StaggerProps) {
  const ref  = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px 0px' })

  return (
    <div ref={ref} className={className}>
      {Array.isArray(children)
        ? children.map((child, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: direction === 'up' ? 24 : 0 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: baseDelay + i * staggerDelay, ease: [0.21, 0.47, 0.32, 0.98] }}
            >
              {child}
            </motion.div>
          ))
        : children}
    </div>
  )
}
