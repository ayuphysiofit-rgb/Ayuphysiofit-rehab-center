'use client'

import { useState, useMemo } from 'react'
import { Play, Search, Video } from 'lucide-react'
import { AnimateIn, StaggerIn } from '@/components/shared/AnimateIn'
import { STATIC_VIDEOS } from '@/lib/data/static'

const BODY_AREAS = ['all', 'neck', 'back', 'shoulder', 'knee', 'general'] as const
type BodyArea = typeof BODY_AREAS[number]

function VideoCard({ video, locale }: { video: (typeof STATIC_VIDEOS)[0]; locale: string }) {
  const title = locale === 'te' ? (video.title_te ?? video.title_en) : video.title_en
  const desc  = locale === 'te' ? (video.description_te ?? video.description_en) : video.description_en
  const isYoutube = video.video_url?.includes('youtu')
  const thumbId = isYoutube ? video.video_url?.match(/(?:embed\/|v=|youtu\.be\/)([^?&]+)/)?.[1] : null
  const thumb = thumbId ? `https://img.youtube.com/vi/${thumbId}/mqdefault.jpg` : null

  return (
    <div className="bg-white rounded-2xl shadow-soft border border-brand-border/40 overflow-hidden group">
      {/* Thumbnail */}
      <a
        href={video.video_url ?? '#'}
        target="_blank" rel="noopener noreferrer"
        className="block relative aspect-video bg-brand-primary-muted overflow-hidden"
        aria-label={`Play: ${title}`}
      >
        {thumb ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={thumb} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Video size={36} className="text-brand-primary/20" />
          </div>
        )}
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-soft group-hover:scale-110 transition-transform">
            <Play size={18} className="text-brand-primary ml-0.5" />
          </div>
        </div>
        {video.duration_minutes && (
          <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/70 text-white text-xs rounded">
            {video.duration_minutes} min
          </div>
        )}
      </a>

      <div className="p-4">
        {video.body_area && (
          <span className="text-xs font-medium text-brand-primary uppercase tracking-wide mb-1 block">
            {video.body_area}
          </span>
        )}
        <h3 className="font-semibold text-brand-text text-sm mb-1 leading-snug">{title}</h3>
        {desc && <p className="text-brand-text-muted text-xs leading-relaxed line-clamp-2">{desc}</p>}
        {video.difficulty && (
          <span className={`mt-2 inline-block px-2 py-0.5 text-xs rounded-full ${
            video.difficulty === 'beginner'     ? 'bg-green-50 text-green-700' :
            video.difficulty === 'intermediate' ? 'bg-amber-50 text-amber-700' :
                                                  'bg-red-50 text-red-700'
          }`}>
            {video.difficulty}
          </span>
        )}
      </div>
    </div>
  )
}

export default function VideosPage() {
  const [area, setArea] = useState<BodyArea>('all')
  const [query, setQuery] = useState('')
  const locale = 'en'

  const filtered = useMemo(() =>
    STATIC_VIDEOS.filter(v =>
      (area === 'all' || v.body_area === area) &&
      (!query || v.title_en.toLowerCase().includes(query.toLowerCase()))
    ),
  [area, query])

  return (
    <>
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-teal-900 via-brand-primary to-teal-600 overflow-hidden">
        <div aria-hidden className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/5 blur-3xl pointer-events-none" />
        <div className="container-site relative z-10 text-white text-center">
          <AnimateIn direction="up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-xs font-semibold uppercase tracking-widest mb-6 border border-white/20">
              Exercise Library
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl mb-4">Exercise Video Library</h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Guided exercise videos from our physiotherapists to help you stay active, recover faster, and prevent injury.
            </p>
          </AnimateIn>
          <AnimateIn delay={0.15} className="mt-8 max-w-md mx-auto">
            <div className="relative">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60" />
              <input
                type="search"
                placeholder="Search videos…"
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

      {/* Filter */}
      <section className="bg-white/90 border-b border-brand-border/60 py-4 sticky top-16 z-30 backdrop-blur-sm">
        <div className="container-site flex gap-2 overflow-x-auto scrollbar-hide">
          {BODY_AREAS.map(c => (
            <button
              key={c}
              onClick={() => setArea(c)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors flex-shrink-0 ${
                area === c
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
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-brand-text-muted">
              <Video size={40} className="mx-auto mb-3 opacity-30" />
              <p>No videos found. Try a different search or category.</p>
            </div>
          ) : (
            <StaggerIn className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5" staggerDelay={0.05}>
              {filtered.map(v => <VideoCard key={v.id} video={v} locale={locale} />)}
            </StaggerIn>
          )}
        </div>
      </section>
    </>
  )
}
