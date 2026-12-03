import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Images } from 'lucide-react'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { AnimateIn, StaggerIn } from '@/components/shared/AnimateIn'
import { Button } from '@/components/ui/button'
import type { GalleryItem } from '@/lib/types/supabase'

interface GalleryTeaserProps {
  items: GalleryItem[]
  title: string
  subtitle: string
}

export function GalleryTeaser({ items, title, subtitle }: GalleryTeaserProps) {
  const preview = items.slice(0, 6)

  if (!preview.length) return null

  return (
    <section className="section-padding bg-brand-surface">
      <div className="container-site">
        <SectionHeader eyebrow="Gallery" title={title} subtitle={subtitle} className="mb-10" />

        <StaggerIn
          className="grid grid-cols-2 sm:grid-cols-3 gap-3"
          staggerDelay={0.05}
        >
          {preview.map((item, i) => (
            <div
              key={item.id}
              className={`group relative overflow-hidden rounded-2xl bg-brand-primary-muted ${i === 0 ? 'row-span-2' : ''}`}
              style={{ aspectRatio: i === 0 ? 'auto' : '4/3' }}
            >
              {item.image_url ? (
                <Image
                  src={item.image_url}
                  alt={item.caption_en ?? 'Clinic gallery'}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full min-h-[160px] flex items-center justify-center">
                  <Images size={32} className="text-brand-primary/30" />
                </div>
              )}
              {item.caption_en && (
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                  <p className="text-white text-xs">{item.caption_en}</p>
                </div>
              )}
            </div>
          ))}
        </StaggerIn>

        <AnimateIn delay={0.3} className="text-center mt-8">
          <Button asChild variant="outline" size="lg">
            <Link href="/gallery">
              View full gallery <ArrowRight size={16} />
            </Link>
          </Button>
        </AnimateIn>
      </div>
    </section>
  )
}
