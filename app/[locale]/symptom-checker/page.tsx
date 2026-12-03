'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronRight, ChevronLeft, CheckCircle2, AlertCircle, ArrowRight, RotateCcw } from 'lucide-react'
import { AnimateIn } from '@/components/shared/AnimateIn'
import { Button } from '@/components/ui/button'

interface Step {
  id: string
  question: string
  options: { label: string; value: string; next: string }[]
}

const STEPS: Record<string, Step> = {
  start: {
    id: 'start',
    question: 'Where is your main area of discomfort?',
    options: [
      { label: 'Back or Neck',         value: 'back',      next: 'back_duration' },
      { label: 'Shoulder or Arm',      value: 'shoulder',  next: 'shoulder_type' },
      { label: 'Knee or Hip or Leg',   value: 'leg',       next: 'leg_type' },
      { label: 'Movement or Balance',  value: 'movement',  next: 'movement_type' },
    ],
  },
  back_duration: {
    id: 'back_duration',
    question: 'How long have you had this back / neck pain?',
    options: [
      { label: 'Less than 6 weeks',   value: 'acute',    next: 'result_physio_soon' },
      { label: '6 weeks to 3 months', value: 'subacute', next: 'back_severe' },
      { label: 'More than 3 months',  value: 'chronic',  next: 'back_severe' },
    ],
  },
  back_severe: {
    id: 'back_severe',
    question: 'Do you have any of the following?',
    options: [
      { label: 'Pain radiating down your leg / arm',   value: 'radiating',  next: 'result_physio_urgent' },
      { label: 'Numbness or tingling in limbs',        value: 'numbness',   next: 'result_physio_urgent' },
      { label: 'No, just localised pain and stiffness', value: 'local',     next: 'result_physio_soon' },
    ],
  },
  shoulder_type: {
    id: 'shoulder_type',
    question: 'Which best describes your shoulder issue?',
    options: [
      { label: 'Pain and limited movement (frozen shoulder)', value: 'frozen',   next: 'result_physio_soon' },
      { label: 'Pain after sport / injury',                   value: 'sport',    next: 'result_physio_soon' },
      { label: 'Post-surgery stiffness',                      value: 'surgery',  next: 'result_physio_urgent' },
    ],
  },
  leg_type: {
    id: 'leg_type',
    question: 'Which best describes your knee / hip / leg issue?',
    options: [
      { label: 'Knee pain (arthritis / sports injury)', value: 'knee',   next: 'result_physio_soon' },
      { label: 'Hip pain or replacement recovery',      value: 'hip',    next: 'result_physio_urgent' },
      { label: 'Ankle or foot pain',                    value: 'ankle',  next: 'result_physio_soon' },
    ],
  },
  movement_type: {
    id: 'movement_type',
    question: 'Which best describes your difficulty?',
    options: [
      { label: 'Balance problems or falls',                   value: 'balance',  next: 'result_physio_urgent' },
      { label: 'Weakness or coordination after stroke/injury', value: 'neuro',   next: 'result_physio_urgent' },
      { label: 'Difficulty walking or stairs',                 value: 'walking', next: 'result_physio_soon' },
    ],
  },
  result_physio_soon: {
    id: 'result_physio_soon', question: '', options: [],
  },
  result_physio_urgent: {
    id: 'result_physio_urgent', question: '', options: [],
  },
}

type ResultKey = 'result_physio_soon' | 'result_physio_urgent'

const RESULTS: Record<ResultKey, { icon: React.ComponentType<{ size?: number; className?: string }>; color: string; title: string; desc: string; cta: string }> = {
  result_physio_soon: {
    icon: CheckCircle2,
    color: 'text-green-600',
    title: 'Physiotherapy is Likely to Help You',
    desc: 'Your symptoms suggest that physiotherapy could significantly help your condition. We recommend booking an initial assessment so our therapist can design a personalised treatment plan for you.',
    cta: 'Book Your Assessment',
  },
  result_physio_urgent: {
    icon: AlertCircle,
    color: 'text-brand-primary',
    title: 'We Recommend Prompt Attention',
    desc: 'Your symptoms suggest you should be assessed soon. Our physiotherapists have experience with more complex conditions. Please contact us to book an urgent appointment, or call us directly.',
    cta: 'Book Urgent Appointment',
  },
}

export default function SymptomCheckerPage() {
  const [history, setHistory] = useState<string[]>(['start'])
  const current = history[history.length - 1]
  const step = STEPS[current]
  const isResult = current.startsWith('result_')

  function choose(next: string) {
    setHistory(h => [...h, next])
  }

  function back() {
    if (history.length > 1) setHistory(h => h.slice(0, -1))
  }

  function reset() {
    setHistory(['start'])
  }

  const result = isResult ? RESULTS[current as ResultKey] : null

  return (
    <>
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-teal-900 via-brand-primary to-teal-600 overflow-hidden">
        <div aria-hidden className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/5 blur-3xl pointer-events-none" />
        <div className="container-site relative z-10 text-white text-center">
          <AnimateIn direction="up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-xs font-semibold uppercase tracking-widest mb-6 border border-white/20">
              Self-Assessment Tool
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl mb-4">Symptom Checker</h1>
            <p className="text-white/80 text-lg max-w-xl mx-auto">
              Answer a few quick questions to find out if physiotherapy is right for you.
            </p>
          </AnimateIn>
        </div>
        <div className="absolute bottom-0 inset-x-0" aria-hidden>
          <svg viewBox="0 0 1440 48" fill="none" className="w-full block">
            <path d="M0 48L1440 48L1440 24C1200 48 960 0 720 0C480 0 240 48 0 24L0 48Z" fill="#FFFDF9" />
          </svg>
        </div>
      </section>

      {/* Quiz */}
      <section className="section-padding bg-brand-surface">
        <div className="container-site max-w-xl mx-auto">
          {/* Progress dots */}
          <div className="flex gap-1.5 mb-8 justify-center">
            {history.map((_, i) => (
              <div key={i} className={`h-1.5 rounded-full transition-all ${i === history.length - 1 ? 'w-6 bg-brand-primary' : 'w-1.5 bg-brand-primary/30'}`} />
            ))}
          </div>

          {!isResult ? (
            <div key={current} className="bg-white rounded-3xl shadow-soft border border-brand-border/40 p-8">
              <h2 className="font-heading text-xl sm:text-2xl text-brand-text mb-6 text-center">{step.question}</h2>
              <div className="space-y-3">
                {step.options.map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => choose(opt.next)}
                    className="w-full flex items-center justify-between gap-3 px-5 py-4 rounded-xl border border-brand-border hover:border-brand-primary hover:bg-brand-primary-muted text-left transition-all group"
                  >
                    <span className="text-brand-text text-sm font-medium group-hover:text-brand-primary transition-colors">{opt.label}</span>
                    <ChevronRight size={16} className="text-brand-primary/40 group-hover:text-brand-primary transition-colors flex-shrink-0" />
                  </button>
                ))}
              </div>
              {history.length > 1 && (
                <button onClick={back} className="mt-6 flex items-center gap-1.5 text-sm text-brand-text-muted hover:text-brand-primary transition-colors mx-auto">
                  <ChevronLeft size={14} /> Back
                </button>
              )}
            </div>
          ) : result && (
            <div className="bg-white rounded-3xl shadow-soft border border-brand-border/40 p-8 text-center">
              <div className="w-16 h-16 rounded-2xl bg-brand-primary-muted flex items-center justify-center mx-auto mb-5">
                <result.icon size={28} className={result.color} />
              </div>
              <h2 className="font-heading text-2xl text-brand-text mb-3">{result.title}</h2>
              <p className="text-brand-text-muted leading-relaxed mb-8">{result.desc}</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button asChild variant="default" size="lg">
                  <Link href="/book">
                    {result.cta} <ArrowRight size={16} />
                  </Link>
                </Button>
                <Button variant="ghost" size="lg" onClick={reset}>
                  <RotateCcw size={16} /> Start Over
                </Button>
              </div>
            </div>
          )}

          <p className="text-center text-brand-text-muted text-xs mt-6">
            This tool is for guidance only and does not constitute medical advice. Always consult a qualified healthcare professional for a diagnosis.
          </p>
        </div>
      </section>
    </>
  )
}
