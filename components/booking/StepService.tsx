import { Activity, Brain, Baby, Heart, Home, Video, ArrowRight } from 'lucide-react'
import type { Service } from '@/lib/types/supabase'
import type { BookingState } from './types'

const ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Activity, Brain, Baby, Heart, Home, Video,
}
const CATEGORY_ICONS: Record<string, string> = {
  orthopedic: 'Activity', neuro: 'Brain', pediatric: 'Baby',
  geriatric: 'Heart', home_visit: 'Home', online: 'Video',
}
const CATEGORY_COLORS: Record<string, string> = {
  orthopedic: 'border-blue-200   bg-blue-50   text-blue-600',
  neuro:      'border-purple-200 bg-purple-50 text-purple-600',
  pediatric:  'border-pink-200   bg-pink-50   text-pink-500',
  geriatric:  'border-rose-200   bg-rose-50   text-rose-500',
  home_visit: 'border-amber-200  bg-amber-50  text-amber-600',
  online:     'border-teal-200   bg-teal-50   text-teal-600',
}

interface Props {
  services: Service[]
  value: Pick<BookingState, 'serviceId' | 'serviceName' | 'visitType'>
  onSelect: (serviceId: string | null, serviceName: string, visitType: BookingState['visitType']) => void
  locale: string
}

export function StepService({ services, value, onSelect, locale }: Props) {
  return (
    <div>
      <h2 className="font-heading text-xl text-brand-text mb-1">What do you need help with?</h2>
      <p className="text-brand-text-muted text-sm mb-6">Select the service that best fits your condition. You can discuss details with your therapist during the session.</p>

      <div className="space-y-3">
        {services.map(s => {
          const name = locale === 'te' ? (s.name_te ?? s.name_en) : s.name_en
          const desc = locale === 'te' ? (s.description_te ?? s.description_en) : s.description_en
          const iconKey = s.icon ?? CATEGORY_ICONS[s.category] ?? 'Activity'
          const Icon = ICONS[iconKey] ?? Activity
          const colors = CATEGORY_COLORS[s.category] ?? CATEGORY_COLORS.orthopedic
          const isSelected = value.serviceId === s.id

          // Map service category → visit type
          const defaultVisit: BookingState['visitType'] =
            s.category === 'home_visit' ? 'home' :
            s.category === 'online'     ? 'online' : 'clinic'

          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onSelect(s.id, name, defaultVisit)}
              className={`w-full flex items-start gap-4 p-4 rounded-2xl border-2 text-left transition-all ${
                isSelected
                  ? 'border-brand-primary bg-brand-primary-muted shadow-soft'
                  : 'border-brand-border bg-white hover:border-brand-primary/40 hover:bg-brand-primary-muted/50'
              }`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${colors}`}>
                <Icon size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <p className={`font-semibold text-sm ${isSelected ? 'text-brand-primary' : 'text-brand-text'}`}>{name}</p>
                {desc && <p className="text-brand-text-muted text-xs mt-0.5 line-clamp-2">{desc}</p>}
              </div>
              {isSelected && <ArrowRight size={16} className="text-brand-primary flex-shrink-0 mt-1" />}
            </button>
          )
        })}

        {/* "Not sure" option */}
        <button
          type="button"
          onClick={() => onSelect(null, 'General Assessment', 'clinic')}
          className={`w-full flex items-center gap-3 p-4 rounded-2xl border-2 text-left transition-all ${
            value.serviceId === null && value.serviceName === 'General Assessment'
              ? 'border-brand-primary bg-brand-primary-muted shadow-soft'
              : 'border-dashed border-brand-border bg-white hover:border-brand-primary/40'
          }`}
        >
          <div className="w-10 h-10 rounded-xl bg-brand-surface-alt flex items-center justify-center flex-shrink-0 text-brand-text-muted text-lg font-bold">?</div>
          <div>
            <p className="font-semibold text-sm text-brand-text">Not Sure</p>
            <p className="text-brand-text-muted text-xs">Book a general assessment — your therapist will advise</p>
          </div>
        </button>
      </div>

      {/* Visit type selector — shown after service picked */}
      {value.serviceName && (
        <div className="mt-6">
          <p className="text-sm font-medium text-brand-text mb-3">Session type</p>
          <div className="grid grid-cols-3 gap-2">
            {([
              { v: 'clinic', label: 'At Clinic' },
              { v: 'home',   label: 'Home Visit' },
              { v: 'online', label: 'Online' },
            ] as const).map(({ v, label }) => (
              <button
                key={v}
                type="button"
                onClick={() => onSelect(value.serviceId, value.serviceName, v)}
                className={`py-2 px-3 rounded-xl text-sm font-medium border-2 transition-all ${
                  value.visitType === v
                    ? 'border-brand-primary bg-brand-primary text-white'
                    : 'border-brand-border bg-white text-brand-text-muted hover:border-brand-primary/40'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
