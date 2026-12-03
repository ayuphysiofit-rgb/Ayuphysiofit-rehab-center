import { StatCounter } from '@/components/shared/StatCounter'
import { AnimateIn } from '@/components/shared/AnimateIn'

const STATS = [
  { value: 5000, suffix: '+',  label: 'Patients Treated'     },
  { value: 10,   suffix: '+',  label: 'Years of Excellence'  },
  { value: 98,   suffix: '%',  label: 'Patient Satisfaction' },
  { value: 6,    suffix: '',   label: 'Service Specialities' },
]

export function StatsSection() {
  return (
    <section className="py-16 gradient-brand">
      <div className="container-site">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map(({ value, suffix, label }, i) => (
            <AnimateIn key={label} delay={i * 0.1} direction="up">
              <StatCounter
                value={value}
                suffix={suffix}
                label={label}
                valueClassName="text-white"
                className="[&_p]:text-white/70"
              />
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  )
}
