'use client'

import { useState } from 'react'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight, Images } from 'lucide-react'
import { AnimateIn, StaggerIn } from '@/components/shared/AnimateIn'
import { STATIC_GALLERY } from '@/lib/data/static'
import type { GalleryItem } from '@/lib/types/supabase'

const CATEGORIES = ['all', 'clinic', 'team', 'equipment', 'events'] as const
type Category = typeof CATEGORIES[number]

export default function GalleryPage() {
  const [cat, setCat] = useState<Category>('all')
  const [lightbox, setLightbox] = useState<number | null>(null)

  const items = STATIC_GALLERY.filter(g => cat === 'all' || g.category === cat)

  function prev() {
    if (lightbox === null) return
    setLightbox((lightbox - 1 + items.length) % items.length)
  }
  function next() {
    if (lightbox === null) return
    setLightbox((lightbox + 1) % items.length)
  }

  return (
    <>
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-teal-900 via-brand-primary to-teal-600 overflow-hidden">
        <div aria-hidden className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/5 blur-3xl pointer-events-none" />
        <div className="container-site relative z-10 text-white text-center">
          <AnimateIn direction="up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-xs font-semibold uppercase tracking-widest mb-6 border border-white/20">
              See Our Space
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl mb-4">Our Gallery</h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              A warm, modern clinic designed with your comfort and recovery in mind.
            </p>
          </AnimateIn>
        </div>
        <div className="absolute bottom-0 inset-x-0" aria-hidden>
          <svg viewBox="0 0 1440 48" fill="none" className="w-full block">
            <path d="M0 48L1440 48L1440 24C1200 48 960 0 720 0C480 0 240 48 0 24L0 48Z" fill="#FFFDF9" />
          </svg>
        </div>
      </section>

      {/* Filter */}
      <section className="bg-white border-b border-brand-border/60 py-4 sticky top-16 z-30 backdrop-blur-sm bg-white/90">
        <div className="container-site flex gap-2 overflow-x-auto scrollbar-hide">
          {CATEGORIES.map(c => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors flex-shrink-0 ${
                cat === c
                  ? 'bg-brand-primary text-white'
                  : 'bg-white border border-brand-border text-brand-text-muted hover:border-brand-primary hover:text-brand-primary'
              }`}
            >
              {c.charAt(0).toUpperCase() + c.slice(1)}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="section-padding bg-brand-surface">
        <div className="container-site">
          {items.length === 0 ? (
            <div className="text-center py-20 text-brand-text-muted">
              <Images size={40} className="mx-auto mb-3 opacity-30" />
              <p>No photos in this category yet.</p>
            </div>
          ) : (
            <StaggerIn className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3" staggerDelay={0.04}>
              {items.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => setLightbox(i)}
                  className="group relative overflow-hidden rounded-2xl bg-brand-primary-muted aspect-square focus:outline-none focus:ring-2 focus:ring-brand-primary"
                  aria-label={item.caption_en ?? 'Gallery image'}
                >
                  {item.image_url && !item.image_url.startsWith('/placeholder') ? (
                    <Image src={item.image_url} alt={item.alt_text ?? item.caption_en ?? ''} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Images size={28} className="text-brand-primary/20" />
                    </div>
                  )}
                  {item.caption_en && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                      <p className="text-white text-xs text-left">{item.caption_en}</p>
                    </div>
                  )}
                </button>
              ))}
            </StaggerIn>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={e => { e.stopPropagation(); prev() }}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            aria-label="Previous"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={e => { e.stopPropagation(); next() }}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            aria-label="Next"
          >
            <ChevronRight size={20} />
          </button>
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            aria-label="Close"
          >
            <X size={20} />
          </button>

          <div
            className="relative max-w-4xl max-h-[80vh] w-full"
            onClick={e => e.stopPropagation()}
          >
            {items[lightbox].image_url && !items[lightbox].image_url!.startsWith('/placeholder') ? (
              <div className="relative w-full aspect-video">
                <Image
                  src={items[lightbox].image_url!}
                  alt={items[lightbox].alt_text ?? ''}
                  fill
                  className="object-contain rounded-xl"
                />
              </div>
            ) : (
              <div className="w-full aspect-video bg-white/5 rounded-xl flex items-center justify-center">
                <Images size={48} className="text-white/20" />
              </div>
            )}
            {items[lightbox].caption_en && (
              <p className="text-white/70 text-sm text-center mt-3">{items[lightbox].caption_en}</p>
            )}
          </div>
        </div>
      )}
    </>
  )
}
