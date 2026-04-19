// ReviewsPage — Community reviews hub
// HCI: Cialdini Social Proof, Authority (verified badge), Serial Position Effect
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, ThumbsUp, BadgeCheck, Filter } from 'lucide-react';
import clsx from 'clsx';
import { RESTAURANTS } from '../data/restaurants';
import { ShowMoreGrid } from '../components/ui/ShowMoreGrid';
import type { Review, Restaurant } from '../types';

interface ReviewWithRestaurant extends Review {
  restaurant: Restaurant;
}

// Flatten all reviews with restaurant context
const ALL_REVIEWS: ReviewWithRestaurant[] = RESTAURANTS.flatMap(r =>
  r.reviews.map(rev => ({ ...rev, restaurant: r }))
).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={clsx('w-3.5 h-3.5', i < rating ? 'fill-brand-primary text-brand-primary' : 'text-cream-border')}
        />
      ))}
    </div>
  );
}

export function ReviewsPage() {
  const navigate = useNavigate();
  const [minRating, setMinRating] = useState(0);
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const shown = ALL_REVIEWS
    .filter(r => r.rating >= minRating)
    .filter(r => !verifiedOnly || r.verified);

  // Aggregate stats
  const avgRating = (ALL_REVIEWS.reduce((s, r) => s + r.rating, 0) / ALL_REVIEWS.length).toFixed(1);
  const totalHelpful = ALL_REVIEWS.reduce((s, r) => s + r.helpful, 0);
  const verifiedCount = ALL_REVIEWS.filter(r => r.verified).length;

  return (
    <div className="min-h-screen bg-cream-base pt-16 font-serif">
      {/* Header */}
      <div className="bg-white border-b border-cream-border px-8 sm:px-14 lg:px-20 py-12">
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow mb-3">Community Voice</p>
          <h1 className="text-5xl font-semibold text-ink-primary">Guest Reviews</h1>
          <p className="text-ink-secondary mt-3 text-lg max-w-xl">
            Authentic, unfiltered reviews from verified diners across our curated restaurant network.
          </p>
          {/* Stats row */}
          <div className="flex flex-wrap gap-10 mt-8">
            {[
              { label: 'Average rating', value: `${avgRating} / 5` },
              { label: 'Verified reviews', value: verifiedCount },
              { label: 'Helpful votes', value: totalHelpful.toLocaleString() },
              { label: 'Total reviews', value: ALL_REVIEWS.length },
            ].map(s => (
              <div key={s.label}>
                <p className="text-3xl font-semibold text-ink-primary">{s.value}</p>
                <p className="eyebrow mt-0.5 text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white border-b border-cream-border sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-3 flex flex-wrap items-center gap-4">
          <Filter className="w-4 h-4 text-ink-muted" />
          <span className="eyebrow text-xs">Min rating:</span>
          {[0, 4, 5].map(r => (
            <button
              key={r}
              onClick={() => setMinRating(r)}
              className={clsx(
                'px-3 py-1 text-sm font-serif border transition-colors',
                minRating === r
                  ? 'bg-brand-primary text-white border-brand-primary'
                  : 'bg-white text-ink-secondary border-cream-border hover:border-brand-primary'
              )}
            >
              {r === 0 ? 'Any' : `${r}★`}
            </button>
          ))}
          <label className="flex items-center gap-2 cursor-pointer ml-4">
            <input
              type="checkbox"
              checked={verifiedOnly}
              onChange={e => setVerifiedOnly(e.target.checked)}
              className="accent-brand-primary"
            />
            <span className="text-sm font-serif text-ink-secondary flex items-center gap-1">
              <BadgeCheck className="w-3.5 h-3.5 text-brand-primary" /> Verified only
            </span>
          </label>
          <span className="ml-auto text-sm text-ink-muted font-serif">{shown.length} review{shown.length !== 1 ? 's' : ''}</span>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-6 lg:px-10 py-10">
        <ShowMoreGrid
          items={shown}
          gridClassName="flex flex-col gap-5"
          renderItem={(rev) => (
            <article className="card p-6 animate-fade-in">
              <div className="flex items-start gap-4">
                <img
                  src={rev.authorAvatar}
                  alt={rev.authorName}
                  className="w-11 h-11 rounded-full object-cover flex-shrink-0 border border-cream-border"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="font-semibold text-ink-primary text-base">{rev.authorName}</span>
                    {rev.verified && (
                      <span className="flex items-center gap-1 text-xs text-brand-deep font-medium">
                        <BadgeCheck className="w-3.5 h-3.5" /> Verified diner
                      </span>
                    )}
                    <span className="text-xs text-ink-light ml-auto">{rev.date}</span>
                  </div>
                  <StarRow rating={rev.rating} />
                  <button
                    onClick={() => navigate(`/restaurant/${rev.restaurant.id}`)}
                    className="text-sm text-brand-deep hover:underline mt-0.5 font-medium"
                  >
                    {rev.restaurant.name} · {rev.restaurant.cuisine}
                  </button>
                  <p className="mt-3 text-base text-ink-secondary leading-relaxed">{rev.body}</p>
                  <div className="mt-4 flex items-center gap-1.5 text-sm text-ink-muted">
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>{rev.helpful} people found this helpful</span>
                  </div>
                </div>
              </div>
            </article>
          )}
          expandLabel="Read More Reviews"
        />
      </main>
    </div>
  );
}
