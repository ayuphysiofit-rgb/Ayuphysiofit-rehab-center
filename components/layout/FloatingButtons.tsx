'use client'

import { useTranslations } from 'next-intl'
import { Phone, MessageCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FloatingButtonsProps {
  phone?: string
  whatsapp?: string
}

export function FloatingButtons({
  phone     = '+91XXXXXXXXXX',
  whatsapp  = '91XXXXXXXXXX',
}: FloatingButtonsProps) {
  const t = useTranslations('floatingButtons')

  return (
    <div
      aria-label="Quick contact"
      className="fixed bottom-6 right-5 z-40 flex flex-col gap-3 items-end"
    >
      {/* WhatsApp */}
      <a
        href={`https://wa.me/${whatsapp}?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment.`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('whatsapp')}
        className={cn(
          'group flex items-center gap-0 overflow-hidden',
          'h-13 rounded-full bg-green-500 shadow-lg text-white',
          'hover:gap-3 hover:pr-4 hover:pl-3',
          'transition-all duration-300 ease-out',
          'pl-3 pr-3'
        )}
        style={{ height: '3.25rem', minWidth: '3.25rem' }}
      >
        <MessageCircle size={22} className="flex-shrink-0" />
        <span className="max-w-0 group-hover:max-w-xs overflow-hidden whitespace-nowrap text-sm font-medium transition-all duration-300 ease-out">
          {t('whatsapp')}
        </span>
      </a>

      {/* Call */}
      <a
        href={`tel:${phone}`}
        aria-label={t('call')}
        className={cn(
          'group flex items-center gap-0 overflow-hidden',
          'h-13 rounded-full bg-brand-primary shadow-lg text-white',
          'hover:gap-3 hover:pr-4 hover:pl-3',
          'transition-all duration-300 ease-out',
          'pl-3 pr-3'
        )}
        style={{ height: '3.25rem', minWidth: '3.25rem' }}
      >
        <Phone size={20} className="flex-shrink-0" />
        <span className="max-w-0 group-hover:max-w-xs overflow-hidden whitespace-nowrap text-sm font-medium transition-all duration-300 ease-out">
          {t('call')}
        </span>
      </a>
    </div>
  )
}
