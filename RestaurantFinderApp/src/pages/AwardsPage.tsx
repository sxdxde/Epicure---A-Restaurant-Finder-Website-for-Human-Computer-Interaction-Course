// AwardsPage — Trending & awarded restaurants
// HCI: Cialdini Authority, Von Restorff Effect, Social Proof
import { useNavigate } from 'react-router-dom';
import { Award, Flame, Star, TrendingUp } from 'lucide-react';
import { RESTAURANTS } from '../data/restaurants';
import { ShowMoreGrid } from '../components/ui/ShowMoreGrid';

const AWARD_CATEGORIES = [
  {
    id: 'michelin',
    label: 'Michelin Starred',
    icon: Star,
    description: 'Restaurants recognised by the Michelin Guide for exceptional cuisine.',
    restaurants: RESTAURANTS.filter(r => r.awards.some(a => a.toLowerCase().includes('michelin'))),
  },
  {
    id: 'trending',
    label: 'Trending Now',
    icon: Flame,
    description: 'The hottest tables in the city based on real-time booking momentum.',
    restaurants: RESTAURANTS.filter(r => r.isTrending),
  },
  {
    id: 'popular',
    label: 'Most Popular',
    icon: TrendingUp,
    description: 'Community favourites with the highest diner approval ratings.',
    restaurants: RESTAURANTS.filter(r => r.isPopular).sort((a, b) => b.reviewCount - a.reviewCount),
  },
];

export function AwardsPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-cream-base pt-16 font-serif">
      {/* Hero */}
      <div className="bg-white border-b border-cream-border px-8 sm:px-14 lg:px-20 py-12">
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow mb-3 flex items-center gap-2">
            <Award className="w-4 h-4 text-brand-primary" /> Recognition & Excellence
          </p>
          <h1 className="text-5xl font-semibold text-ink-primary">Awards &amp; Trending</h1>
          <p className="text-ink-secondary mt-3 text-lg max-w-xl">
            The most acclaimed, trending, and beloved restaurants in our collection — curated with independent rigour.
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 lg:px-10 py-12 space-y-16">
        {AWARD_CATEGORIES.map(cat => (
          <section key={cat.id}>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-cream-surface border border-cream-border flex items-center justify-center">
                <cat.icon className="w-5 h-5 text-brand-primary" strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="text-3xl font-semibold text-ink-primary">{cat.label}</h2>
                <p className="text-ink-secondary text-sm mt-0.5">{cat.description}</p>
              </div>
            </div>
            <hr className="divider my-5" />
            {cat.restaurants.length === 0 ? (
              <p className="text-ink-muted text-sm">No restaurants matched this category.</p>
            ) : (
              <ShowMoreGrid
                items={cat.restaurants}
                gridClassName="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
                renderItem={(r) => (
                  <article
                    onClick={() => navigate(`/restaurant/${r.id}`)}
                    className="card overflow-hidden cursor-pointer group hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <div className="relative h-44 overflow-hidden bg-cream-surface">
                      <img
                        src={r.heroImage}
                        alt={r.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
                      <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                        {r.awards.slice(0, 1).map(a => (
                          <span key={a} className="text-xs bg-white/90 text-brand-deep px-2 py-0.5 font-medium font-serif">
                            {a}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-semibold text-ink-primary group-hover:text-brand-deep transition-colors">
                        {r.name}
                      </h3>
                      <p className="text-sm text-ink-muted mt-0.5">{r.cuisine} · {'$'.repeat(r.priceLevel)}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Star className="w-4 h-4 fill-brand-primary text-brand-primary" />
                        <span className="text-sm font-semibold text-ink-primary">{r.rating}</span>
                        <span className="text-xs text-ink-light">({r.reviewCount.toLocaleString()} reviews)</span>
                      </div>
                    </div>
                  </article>
                )}
                expandLabel={`See All ${cat.label}`}
              />
            )}
          </section>
        ))}
      </main>
    </div>
  );
}
