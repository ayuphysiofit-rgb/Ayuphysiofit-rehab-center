import { getTranslations, setRequestLocale } from 'next-intl/server'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, ArrowLeft, FileText } from 'lucide-react'
import { notFound } from 'next/navigation'
import { AnimateIn } from '@/components/shared/AnimateIn'
import { BookingCTA } from '@/components/home/BookingCTA'
import { isSupabaseConfigured } from '@/lib/supabase/client'
import { createClient } from '@/lib/supabase/server'
import { STATIC_BLOG_POSTS } from '@/lib/data/static'
import type { BlogPost } from '@/lib/types/supabase'

interface Params { locale: string; slug: string }

export async function generateStaticParams() {
  const locales = ['en', 'te']
  return STATIC_BLOG_POSTS.flatMap(post =>
    locales.map(locale => ({ locale, slug: post.slug }))
  )
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { locale, slug } = await params
  const post = STATIC_BLOG_POSTS.find(p => p.slug === slug)
  if (!post) return {}
  const title = locale === 'te' ? (post.seo_title_te ?? post.title_te ?? post.title_en) : (post.seo_title_en ?? post.title_en)
  const description = locale === 'te' ? (post.seo_description_te ?? post.excerpt_te ?? post.excerpt_en ?? '') : (post.seo_description_en ?? post.excerpt_en ?? '')
  return { title, description }
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const [tSite, tCommon] = await Promise.all([
    getTranslations({ locale, namespace: 'site' }),
    getTranslations({ locale, namespace: 'common' }),
  ])

  let post: BlogPost | undefined = STATIC_BLOG_POSTS.find(p => p.slug === slug)

  if (isSupabaseConfigured()) {
    const supabase = await createClient()
    const { data } = await supabase.from('blog_posts').select('*').eq('slug', slug).eq('status', 'published').single()
    if (data) post = data
  }

  if (!post) notFound()

  const title   = locale === 'te' ? (post.title_te   ?? post.title_en)   : post.title_en
  const content = locale === 'te' ? (post.content_te ?? post.content_en) : post.content_en
  const date = post.published_at
    ? new Date(post.published_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
    : ''

  return (
    <>
      {/* Back */}
      <div className="bg-brand-surface-alt border-b border-brand-border/40 py-3">
        <div className="container-site">
          <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-brand-text-muted hover:text-brand-primary transition-colors">
            <ArrowLeft size={14} /> Back to Blog
          </Link>
        </div>
      </div>

      {/* Cover */}
      {post.cover_image_url ? (
        <div className="relative h-72 sm:h-96 bg-brand-primary-muted">
          <Image src={post.cover_image_url} alt={title} fill className="object-cover" priority />
        </div>
      ) : (
        <div className="h-32 bg-gradient-to-br from-teal-900 via-brand-primary to-teal-600" />
      )}

      {/* Article */}
      <article className="section-padding bg-brand-surface">
        <div className="container-site max-w-3xl mx-auto">
          <AnimateIn direction="up">
            <div className="flex items-center gap-2 text-brand-text-muted text-xs mb-4">
              <Calendar size={12} /> {date}
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl text-brand-text mb-8 leading-tight">{title}</h1>
            {content ? (
              <div
                className="prose prose-sm sm:prose max-w-none prose-headings:font-heading prose-headings:text-brand-text prose-p:text-brand-text-muted prose-p:leading-relaxed prose-a:text-brand-primary prose-strong:text-brand-text"
                dangerouslySetInnerHTML={{ __html: content }}
              />
            ) : (
              <div className="text-center py-16 text-brand-text-muted">
                <FileText size={36} className="mx-auto mb-3 opacity-30" />
                <p>Content not available.</p>
              </div>
            )}
          </AnimateIn>

          <div className="mt-10 pt-8 border-t border-brand-border/60">
            <p className="text-brand-text-muted text-sm text-center">
              Have questions about your condition?{' '}
              <Link href="/contact" className="text-brand-primary hover:underline font-medium">
                Ask our physiotherapists →
              </Link>
            </p>
          </div>
        </div>
      </article>

      <BookingCTA
        phone={tSite('phone')}
        whatsapp={tSite('whatsapp')}
        title="Ready to Get Better?"
        subtitle="Book your initial assessment and start your personalised treatment plan today."
        bookLabel={tCommon('bookNow')}
        callLabel={tCommon('callUs')}
        whatsappLabel={tCommon('whatsapp')}
      />
    </>
  )
}
