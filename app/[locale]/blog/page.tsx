import { getTranslations, setRequestLocale } from 'next-intl/server'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, ArrowRight, FileText } from 'lucide-react'
import { AnimateIn, StaggerIn } from '@/components/shared/AnimateIn'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { isSupabaseConfigured } from '@/lib/supabase/client'
import { createClient } from '@/lib/supabase/server'
import { STATIC_BLOG_POSTS } from '@/lib/data/static'
import type { BlogPost } from '@/lib/types/supabase'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'site' })
  return {
    title: `Health Blog | ${t('name')}`,
    description: 'Physiotherapy tips, exercise guides, and health advice from the team at Ayushman Physiofit Rehab Center.',
  }
}

function PostCard({ post, locale }: { post: BlogPost; locale: string }) {
  const title = locale === 'te' ? (post.title_te ?? post.title_en) : post.title_en
  const excerpt = locale === 'te' ? (post.excerpt_te ?? post.excerpt_en) : post.excerpt_en
  const date = post.published_at ? new Date(post.published_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : ''

  return (
    <Link href={`/blog/${post.slug}`} className="group flex flex-col bg-white rounded-2xl shadow-soft border border-brand-border/40 overflow-hidden hover:shadow-card hover:-translate-y-1 transition-all duration-300">
      <div className="relative h-44 bg-brand-primary-muted flex items-center justify-center overflow-hidden">
        {post.cover_image_url ? (
          <Image src={post.cover_image_url} alt={title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <FileText size={36} className="text-brand-primary/20" />
        )}
      </div>
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-center gap-1.5 text-brand-text-muted text-xs">
          <Calendar size={11} />
          {date}
        </div>
        <h2 className="font-heading text-lg text-brand-text leading-snug group-hover:text-brand-primary transition-colors">
          {title}
        </h2>
        {excerpt && (
          <p className="text-brand-text-muted text-sm leading-relaxed line-clamp-3 flex-1">{excerpt}</p>
        )}
        <div className="flex items-center gap-1 text-brand-primary text-sm font-medium mt-auto">
          Read more <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  )
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const tSite = await getTranslations({ locale, namespace: 'site' })

  let posts = STATIC_BLOG_POSTS
  if (isSupabaseConfigured()) {
    const supabase = await createClient()
    const { data } = await supabase
      .from('blog_posts')
      .select('id,slug,title_en,title_te,excerpt_en,excerpt_te,cover_image_url,published_at,status')
      .eq('status', 'published')
      .order('published_at', { ascending: false })
    if (data?.length) posts = data as BlogPost[]
  }

  return (
    <>
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-teal-900 via-brand-primary to-teal-600 overflow-hidden">
        <div aria-hidden className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/5 blur-3xl pointer-events-none" />
        <div className="container-site relative z-10 text-white text-center">
          <AnimateIn direction="up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-xs font-semibold uppercase tracking-widest mb-6 border border-white/20">
              Health Tips & Guides
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl mb-4">Our Health Blog</h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Expert advice from our physiotherapists on managing pain, preventing injury, and staying active.
            </p>
          </AnimateIn>
        </div>
        <div className="absolute bottom-0 inset-x-0" aria-hidden>
          <svg viewBox="0 0 1440 48" fill="none" className="w-full block">
            <path d="M0 48L1440 48L1440 24C1200 48 960 0 720 0C480 0 240 48 0 24L0 48Z" fill="#FFFDF9" />
          </svg>
        </div>
      </section>

      {/* Posts grid */}
      <section className="section-padding bg-brand-surface">
        <div className="container-site">
          {posts.length === 0 ? (
            <div className="text-center py-20 text-brand-text-muted">
              <FileText size={40} className="mx-auto mb-3 opacity-30" />
              <p>No posts published yet. Check back soon!</p>
            </div>
          ) : (
            <StaggerIn className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.06}>
              {posts.map(p => <PostCard key={p.id} post={p} locale={locale} />)}
            </StaggerIn>
          )}
        </div>
      </section>
    </>
  )
}
