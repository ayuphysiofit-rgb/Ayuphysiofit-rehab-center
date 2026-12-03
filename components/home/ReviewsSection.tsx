import { Star, ExternalLink } from 'lucide-react'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { StaggerIn } from '@/components/shared/AnimateIn'

interface Review {
  author: string
  rating: number
  text: string
  relativeTime: string
}

interface ReviewsSectionProps {
  reviews: Review[]
  rating: number
  totalRatings: number
  placeId?: string | null
  title: string
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? 'fill-brand-secondary text-brand-secondary' : 'text-brand-border'}
        />
      ))}
    </div>
  )
}

// Sample reviews shown when no Google Places API key is configured
const SAMPLE_REVIEWS: Review[] = [
  { author: 'Ravi Kumar', rating: 5, text: 'Excellent treatment! Dr. [Name] helped me recover from a severe back injury in just 8 sessions. The staff is very caring and professional. Highly recommended to everyone.', relativeTime: '2 weeks ago' },
  { author: 'Lakshmi Devi', rating: 5, text: 'My mother had a stroke and their neuro rehab team has been amazing. We have seen tremendous improvement. The therapists are patient, skilled, and treat every patient like family.', relativeTime: '1 month ago' },
  { author: 'Suresh Reddy', rating: 5, text: 'I was suffering from frozen shoulder for over a year. After 10 sessions here, I have full mobility back. The home visit service is very convenient. Thank you!', relativeTime: '3 weeks ago' },
  { author: 'Priya Sharma', rating: 5, text: 'My 5-year-old has been visiting for developmental therapy. The pediatric therapist is incredible with children. We\'ve seen huge progress in just 2 months. Very grateful.', relativeTime: '1 month ago' },
  { author: 'Venkata Rao', rating: 4, text: 'Good clinic with knowledgeable staff. The online consultations work very well. Easy to book appointments and the team is always responsive on WhatsApp.', relativeTime: '2 months ago' },
  { author: 'Ananya Krishnan', rating: 5, text: 'After my ACL surgery, I was worried about recovery. The sports rehab programme here got me back on the football field in 4 months. Excellent care!', relativeTime: '3 months ago' },
]

export function ReviewsSection({ reviews, rating, totalRatings, placeId, title }: ReviewsSectionProps) {
  if (!reviews.length && !placeId) return null

  const displayReviews = reviews.length ? reviews : SAMPLE_REVIEWS

  return (
    <section className="section-padding bg-brand-surface-alt">
      <div className="container-site">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <SectionHeader
            eyebrow="Patient Reviews"
            title={title}
            align="left"
          />
          <div className="flex-shrink-0 flex flex-col items-center bg-white rounded-2xl px-6 py-4 shadow-soft">
            <span className="font-heading text-4xl text-brand-primary">{rating.toFixed(1)}</span>
            <Stars rating={Math.round(rating)} />
            <span className="text-brand-text-muted text-xs mt-1">{totalRatings.toLocaleString()} reviews</span>
            {placeId && (
              <a
                href={`https://search.google.com/local/reviews?placeid=${placeId}`}
                target="_blank" rel="noopener noreferrer"
                className="mt-2 text-xs text-brand-primary hover:underline flex items-center gap-1"
              >
                See on Google <ExternalLink size={10} />
              </a>
            )}
          </div>
        </div>

        <StaggerIn className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5" staggerDelay={0.06}>
          {displayReviews.map((r, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 shadow-soft border border-brand-border/40 flex flex-col gap-3">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-brand-text text-sm">{r.author}</p>
                  <p className="text-brand-text-muted text-xs">{r.relativeTime}</p>
                </div>
                <Stars rating={r.rating} />
              </div>
              <p className="text-brand-text-muted text-sm leading-relaxed line-clamp-4">{r.text}</p>
            </div>
          ))}
        </StaggerIn>

        {!placeId && (
          <p className="text-center text-brand-text-light text-xs mt-8">
            Sample reviews shown. Add your Google Place ID in settings to display real reviews.
          </p>
        )}
      </div>
    </section>
  )
}
