'use client'

import { useState, useMemo } from 'react'
import { Search } from 'lucide-react'
import { AnimateIn, StaggerIn } from '@/components/shared/AnimateIn'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion'
import { STATIC_FAQS } from '@/lib/data/static'

const TOPICS = ['all', 'general', 'appointments', 'services', 'booking'] as const
type Topic = typeof TOPICS[number]

export default function FAQPage() {
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState<Topic>('all')

  const filtered = useMemo(() => {
    return STATIC_FAQS.filter(f => {
      const matchTopic = topic === 'all' || f.topic === topic
      const q = query.toLowerCase()
      const matchSearch = !q ||
        f.question_en.toLowerCase().includes(q) ||
        f.answer_en.toLowerCase().includes(q)
      return matchTopic && matchSearch && f.is_visible
    })
  }, [query, topic])

  return (
    <>
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-teal-900 via-brand-primary to-teal-600 overflow-hidden">
        <div aria-hidden className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/5 blur-3xl pointer-events-none" />
        <div className="container-site relative z-10 text-white text-center">
          <AnimateIn direction="up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-xs font-semibold uppercase tracking-widest mb-6 border border-white/20">
              Got Questions?
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl mb-4">Frequently Asked Questions</h1>
            <p className="text-white/80 text-lg max-w-xl mx-auto">
              Everything you need to know about our services, appointments, and how we can help you.
            </p>
          </AnimateIn>

          {/* Search */}
          <AnimateIn delay={0.15} className="mt-8 max-w-md mx-auto">
            <div className="relative">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60" />
              <input
                type="search"
                placeholder="Search questions…"
                value={query}
                onChange={e => setQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/15 border border-white/25 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/40 backdrop-blur-sm text-sm"
              />
            </div>
          </AnimateIn>
        </div>
        <div className="absolute bottom-0 inset-x-0" aria-hidden>
          <svg viewBox="0 0 1440 48" fill="none" className="w-full block">
            <path d="M0 48L1440 48L1440 24C1200 48 960 0 720 0C480 0 240 48 0 24L0 48Z" fill="#FFFDF9" />
          </svg>
        </div>
      </section>

      {/* FAQ body */}
      <section className="section-padding bg-brand-surface">
        <div className="container-site max-w-3xl mx-auto">
          {/* Topic filter */}
          <div className="flex flex-wrap gap-2 mb-8">
            {TOPICS.map(t => (
              <button
                key={t}
                onClick={() => setTopic(t)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  topic === t
                    ? 'bg-brand-primary text-white'
                    : 'bg-white border border-brand-border text-brand-text-muted hover:border-brand-primary hover:text-brand-primary'
                }`}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16 text-brand-text-muted">
              <p className="text-lg mb-2">No questions found</p>
              <p className="text-sm">Try a different search term or topic.</p>
            </div>
          ) : (
            <Accordion type="single" collapsible className="space-y-3">
              {filtered.map(faq => (
                <AccordionItem key={faq.id} value={faq.id}>
                  <AccordionTrigger>{faq.question_en}</AccordionTrigger>
                  <AccordionContent>{faq.answer_en}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          )}

          <AnimateIn delay={0.2} className="mt-12 p-6 bg-brand-primary-muted rounded-2xl border border-brand-primary/20 text-center">
            <p className="text-brand-primary-dark font-medium mb-1">Still have questions?</p>
            <p className="text-brand-text-muted text-sm mb-4">We're always happy to help. Reach out and we'll get back to you quickly.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a href="tel:+91XXXXXXXXXX" className="text-sm font-medium text-brand-primary hover:underline">Call us</a>
              <span className="text-brand-border">·</span>
              <a href="/contact" className="text-sm font-medium text-brand-primary hover:underline">Send a message</a>
            </div>
          </AnimateIn>
        </div>
      </section>
    </>
  )
}
