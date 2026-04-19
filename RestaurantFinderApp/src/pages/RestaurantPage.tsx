// RestaurantPage — implements:
//   • Inverted Pyramid: hero image → key facts → detail → reviews
//   • Dominance: large hero image + restaurant name
//   • Cialdini Authority: award badges prominent
//   • Cialdini Social Proof: rating + review count + testimonials
//   • Cialdini Scarcity: "Only N tables tonight" CTA trigger
//   • Von Restorff Effect: chef specials highlighted differently
//   • Dual-Coding Theory: images + descriptions on menu items
//   • Gestalt Continuity: tab navigation as a single horizontal flow
//   • S3 Feedback: "Saved" heart animation on click
//   • N2 Real World Language: menu sections as naturally named
//   • Raskin Law 1: reservations have undo/modify capability
//   • Universal Design: alt text, keyboard tabs, ARIA labels
//   • N6 Recognition over Recall: breadcrumb + visible navigation

import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  MapPin, Clock, Phone, Heart, Share2, Award, ChevronLeft,
  ChevronRight, Leaf, Star, Flame, ThumbsUp, PenLine, Send
} from 'lucide-react';
import clsx from 'clsx';
import { RESTAURANTS } from '../data/restaurants';
import { UtensilsCrossed } from 'lucide-react';
import { ReservationWizard } from '../components/restaurant/ReservationWizard';
import { StarRating } from '../components/ui/StarRating';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useToast } from '../context/ToastContext';
import { useFavourites } from '../context/FavouritesContext';
import { useUserSession } from '../context/UserSessionContext';

type Tab = 'overview' | 'menu' | 'reviews' | 'hours';

const priceLevels: Record<number, string> = { 1: '$', 2: '$$', 3: '$$$', 4: '$$$$' };

export function RestaurantPage() {
  const { id }                = useParams<{ id: string }>();
  const navigate              = useNavigate();
  const { toast }             = useToast();
  const { has, toggle }       = useFavourites();
  const { user }              = useUserSession();
  const [tab, setTab]         = useState<Tab>('overview');
  const [imgIdx, setImgIdx]   = useState(0);
  const [showWizard, setShowWizard] = useState(false);

  const restaurant = RESTAURANTS.find(r => r.id === id);
  const isFav      = restaurant ? has(restaurant.id) : false;

  if (!restaurant) {
    return (
      // N9 Help Recover from Errors: clear not-found state
      <div className="min-h-screen bg-cream-base flex flex-col items-center justify-center gap-4 pt-16">
        <div className="w-14 h-14 bg-cream-surface border border-cream-border flex items-center justify-center">
          <UtensilsCrossed className="w-6 h-6 text-ink-light" />
        </div>
        <h1 className="text-2xl font-semibold text-ink-primary font-serif">Restaurant not found</h1>
        <p className="text-ink-muted font-serif">We couldn&apos;t find this restaurant in our directory.</p>
        <Button onClick={() => navigate('/search')} icon={<ChevronLeft className="w-4 h-4" />}>
          Back to Search
        </Button>
      </div>
    );
  }

  const r = restaurant;
  const images = [r.heroImage, ...r.images];

  const toggleSave = () => {
    toggle(r.id);
    toast(isFav ? 'Removed from saved restaurants' : 'Saved to your list!', isFav ? 'info' : 'success');
  };

  return (
    <div className="min-h-screen bg-cream-base pt-16 font-serif">

      {/* ── Breadcrumb — N6 Recognition over Recall: user knows where they are ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm text-ink-muted font-serif tracking-wide">
            <li><Link to="/" className="hover:text-brand-deep transition-colors">Home</Link></li>
            <li aria-hidden className="text-ink-light">·</li>
            <li><Link to="/search" className="hover:text-brand-deep transition-colors">Search</Link></li>
            <li aria-hidden className="text-ink-light">·</li>
            <li className="text-ink-secondary truncate max-w-[200px]">{r.name}</li>
          </ol>
        </nav>
      </div>

      {/* ── Hero image carousel — Dominance: largest visual element ── */}
      {/* Dual-Coding: images + text work together */}
      <div className="relative h-64 sm:h-80 lg:h-96 overflow-hidden">
        <img
          src={images[imgIdx]}
          alt={`${r.name} — photo ${imgIdx + 1} of ${images.length}`}
          className="w-full h-full object-cover transition-opacity duration-500"
          loading={imgIdx === 0 ? 'eager' : 'lazy'}
        />
        <div className="absolute inset-0 bg-hero-gradient" />

        {/* Carousel controls — S5 Reversal, S7 Control */}
        {images.length > 1 && (
          <>
            <button
              onClick={() => setImgIdx(i => (i - 1 + images.length) % images.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80
                         border border-cream-border flex items-center justify-center
                         hover:bg-white transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5 text-ink-secondary" />
            </button>
            <button
              onClick={() => setImgIdx(i => (i + 1) % images.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80
                         border border-cream-border flex items-center justify-center
                         hover:bg-white transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5 text-ink-secondary" />
            </button>
            {/* Dots — N1 Visibility: shows position in carousel */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setImgIdx(i)}
                  className={clsx('rounded-full transition-all duration-200',
                    i === imgIdx ? 'w-6 h-1.5 bg-brand-primary' : 'w-1.5 h-1.5 bg-white/60 hover:bg-white/90')}
                  aria-label={`View image ${i + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* ── Main content ── */}
          <main id="main-content" className="flex-1 min-w-0">

            {/* Restaurant header */}
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  {r.isOpen
                    ? <Badge variant="open" dot>Open · Closes {r.openUntil}</Badge>
                    : <Badge variant="closed" dot>Closed</Badge>
                  }
                  {r.awards.slice(0, 2).map(a => (
                    <Badge key={a} variant="award">
                      <Award className="w-3 h-3" /> {a.split(' ').slice(0, 3).join(' ')}
                    </Badge>
                  ))}
                </div>
                <h1 className="text-2xl sm:text-3xl font-semibold text-ink-primary font-serif">
                  {r.name}
                </h1>
                <p className="text-ink-secondary mt-1">{r.cuisine} · {priceLevels[r.priceLevel]}</p>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={toggleSave}
                  className={clsx(
                    'w-10 h-10 rounded-xl flex items-center justify-center border transition-all duration-300',
                    isFav
                      ? 'bg-red-50 border-red-300 text-red-500 scale-110'
                      : 'border-cream-border text-ink-muted hover:border-red-300 hover:text-red-400 bg-white',
                  )}
                  aria-label={isFav ? 'Remove from saved' : 'Save restaurant'}
                  aria-pressed={isFav}
                >
                  <Heart className={clsx('w-5 h-5 transition-transform', isFav && 'fill-current scale-110')} />
                </button>
                <button
                  className="w-10 h-10 flex items-center justify-center border border-cream-border
                             text-ink-muted hover:text-ink-primary hover:border-brand-primary bg-white transition-all"
                  aria-label="Share restaurant"
                  onClick={() => { navigator.clipboard?.writeText(window.location.href); toast('Link copied!', 'success'); }}
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Rating */}
            <StarRating rating={r.rating} reviewCount={r.reviewCount} size="lg" className="mb-4" />

            {/* Meta — Gestalt Proximity: related info grouped */}
            <div className="flex flex-wrap gap-4 text-sm text-ink-secondary mb-6">
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-primary flex-shrink-0" />
                {r.address}, {r.city}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-primary flex-shrink-0" />
                {r.isOpen ? `Open until ${r.openUntil}` : 'Currently closed'}
              </span>
              <span className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-primary flex-shrink-0" />
                {r.phone}
              </span>
            </div>

            {/* Tab navigation — Gestalt Continuity: single horizontal flow */}
            <div
              role="tablist"
              aria-label="Restaurant information"
              className="flex gap-1 border-b border-cream-border mb-6"
            >
              {(['overview', 'menu', 'reviews', 'hours'] as Tab[]).map(t => (
                <button
                  key={t}
                  role="tab"
                  aria-selected={tab === t}
                  aria-controls={`tab-${t}`}
                  id={`tab-btn-${t}`}
                  onClick={() => setTab(t)}
                  className={clsx(
                    'px-4 py-3 text-sm font-semibold capitalize transition-all duration-200 border-b-2 -mb-px',
                    tab === t
                      ? 'border-brand-primary text-brand-deep'
                      : 'border-transparent text-ink-muted hover:text-ink-primary hover:border-cream-border',
                  )}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* ── Tab: Overview ── */}
            {tab === 'overview' && (
              <div
                id="tab-overview"
                role="tabpanel"
                aria-labelledby="tab-btn-overview"
                className="space-y-6 animate-fade-in"
              >
                <p className="text-ink-secondary leading-relaxed">{r.description}</p>

                <div>
                  <h3 className="eyebrow mb-3">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {r.tags.map(tag => (
                      <span key={tag} className="px-3 py-1.5 text-sm bg-cream-surface text-ink-muted
                                                  border border-cream-border font-serif">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {r.awards.length > 0 && (
                  <div>
                    <h3 className="eyebrow mb-3">Awards & Recognition</h3>
                    <div className="space-y-2">
                      {r.awards.map(a => (
                        <div key={a} className="flex items-center gap-3 text-sm">
                          <Award className="w-4 h-4 text-brand-primary flex-shrink-0" />
                          <span className="text-ink-primary font-medium">{a}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Top 2 reviews preview — Cialdini Social Proof */}
                <div>
                  <h3 className="eyebrow mb-3">Recent Reviews</h3>
                  <div className="space-y-3">
                    {r.reviews.slice(0, 2).map(rev => (
                      <ReviewCard key={rev.id} review={rev} />
                    ))}
                  </div>
                  {r.reviews.length > 2 && (
                    <button
                      onClick={() => setTab('reviews')}
                      className="mt-3 text-sm text-brand-primary hover:underline"
                    >
                      See all {r.reviews.length} reviews →
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* ── Tab: Menu — Dual-Coding: image + text per item ── */}
            {tab === 'menu' && (
              <div
                id="tab-menu"
                role="tabpanel"
                aria-labelledby="tab-btn-menu"
                className="space-y-8 animate-fade-in"
              >
                {r.menu.map(section => (
                  <div key={section.section}>
                    <h3 className="text-base font-semibold text-ink-primary mb-4 pb-2 border-b border-cream-border font-serif">
                      {section.section}
                    </h3>
                    <div className="space-y-3">
                      {section.items.map(item => (
                        // Von Restorff: chef specials are visually distinct
                        <div
                          key={item.id}
                          className={clsx(
                            'card p-4 flex gap-4 items-start transition-all duration-200',
                            item.isChefSpecial && 'border-brand-primary/30 bg-brand-light/20',
                          )}
                        >
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1 flex-wrap">
                              <span className="font-semibold text-ink-primary text-sm">{item.name}</span>
                              {item.isVeg && (
                                <span className="flex items-center gap-1 text-xs text-brand-success">
                                  <Leaf className="w-3 h-3" /> Veg
                                </span>
                              )}
                              {item.isChefSpecial && (
                                <span className="flex items-center gap-1 text-xs text-brand-deep">
                                  <Flame className="w-3 h-3" /> Chef's Special
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-ink-secondary leading-relaxed">{item.description}</p>
                            {item.calories && (
                              <p className="text-xs text-ink-muted mt-1">{item.calories} cal</p>
                            )}
                          </div>
                          <div className="flex-shrink-0 text-right">
                            <span className="text-sm font-bold text-ink-primary">${item.price}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* ── Tab: Reviews ── */}
            {tab === 'reviews' && (
              <div
                id="tab-reviews"
                role="tabpanel"
                aria-labelledby="tab-btn-reviews"
                className="space-y-4 animate-fade-in"
              >
                {/* Rating summary */}
                <div className="card p-5 flex items-center gap-6 mb-6">
                  <div className="text-center">
                    <p className="text-4xl font-semibold text-brand-deep font-serif">{r.rating}</p>
                    <StarRating rating={r.rating} showNumber={false} size="sm" className="justify-center mt-1" />
                    <p className="text-xs text-ink-muted mt-1 font-serif">{r.reviewCount.toLocaleString()} reviews</p>
                  </div>
                  <div className="flex-1">
                    {[5, 4, 3, 2, 1].map(stars => {
                      const count = r.reviews.filter(rev => Math.round(rev.rating) === stars).length;
                      const pct   = r.reviews.length ? (count / r.reviews.length) * 100 : 0;
                      return (
                        <div key={stars} className="flex items-center gap-2 mb-1.5">
                          <span className="text-xs text-ink-muted w-3 font-serif">{stars}</span>
                          <Star className="w-3 h-3 text-brand-primary fill-brand-primary" />
                          <div className="flex-1 h-1.5 bg-cream-border overflow-hidden">
                            <div className="h-full bg-brand-primary" style={{ width: `${pct}%` }} />
                          </div>
                          <span className="text-xs text-ink-muted w-4 font-serif">{count}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Write a Review — only if signed in */}
                <WriteReview restaurantId={r.id} restaurantName={r.name} user={user} onToast={toast} />

                {r.reviews.map(rev => <ReviewCard key={rev.id} review={rev} />)}
              </div>
            )}

            {/* ── Tab: Hours ── */}
            {tab === 'hours' && (
              <div
                id="tab-hours"
                role="tabpanel"
                aria-labelledby="tab-btn-hours"
                className="space-y-2 animate-fade-in"
              >
                {Object.entries(r.openingHours).map(([day, hours]) => {
                  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
                  const isToday = day === today;
                  return (
                    <div
                      key={day}
                      className={clsx(
                        'flex items-center justify-between py-3 px-4',
                        isToday ? 'bg-brand-light/40 border border-brand-primary/30' : 'hover:bg-cream-surface',
                      )}
                    >
                      <span className={clsx('text-sm capitalize font-medium', isToday ? 'text-brand-primary' : 'text-ink-secondary')}>
                        {day} {isToday && '(today)'}
                      </span>
                      <span className={clsx('text-sm font-serif', hours === 'Closed' ? 'text-brand-danger' : 'text-ink-secondary')}>
                        {hours}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </main>

          {/* ── Sidebar: Reservation CTA ── */}
          <aside className="lg:w-80 flex-shrink-0" aria-label="Make a reservation">
            <div className="card p-6 sticky top-24">
              <h2 className="text-lg font-semibold text-ink-primary mb-2 font-serif">Reserve a Table</h2>

              {/* Scarcity — Cialdini: urgency trigger */}
              {r.isOpen && r.tablesAvailable <= 5 && (
                <div className="mb-4">
                  <Badge variant="scarcity">
                    Only {r.tablesAvailable} {r.tablesAvailable === 1 ? 'table' : 'tables'} left tonight
                  </Badge>
                </div>
              )}

              {r.isOpen ? (
                <>
                  <p className="text-sm text-ink-secondary mb-5">
                    Book your table now for {r.tablesAvailable > 0 ? 'tonight or' : 'an'} upcoming date.
                    {r.tablesAvailable > 0 ? ' Limited availability.' : ''}
                  </p>
                  {/* Fitts' Law: large, prominent CTA button */}
                  <Button
                    fullWidth
                    size="lg"
                    onClick={() => setShowWizard(true)}
                    className="shadow-glow-md"
                  >
                    Book a Table
                  </Button>
                  <p className="text-xs text-ink-muted text-center mt-3">No credit card required</p>
                </>
              ) : (
                <div className="text-center py-4">
                  <p className="text-ink-secondary text-sm mb-4">
                    This restaurant is currently closed. Book for a future date.
                  </p>
                  <Button fullWidth variant="outline" onClick={() => setShowWizard(true)}>
                    Reserve for Later
                  </Button>
                </div>
              )}

              <div className="border-t border-cream-border mt-6 pt-5 space-y-2">
                <div className="flex items-center gap-2 text-sm text-ink-secondary">
                  <Clock className="w-4 h-4 text-brand-primary flex-shrink-0" />
                  <span>{r.isOpen ? `Open until ${r.openUntil}` : 'Closed'}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-ink-secondary">
                  <MapPin className="w-4 h-4 text-brand-primary flex-shrink-0" />
                  <span>{r.distance} km away · {r.address}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-ink-secondary">
                  <Phone className="w-4 h-4 text-brand-primary flex-shrink-0" />
                  <a href={`tel:${r.phone}`} className="hover:text-brand-primary transition-colors">{r.phone}</a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* ── Reservation Wizard Modal ── */}
      {showWizard && (
        <ReservationWizard
          restaurantName={r.name}
          onClose={() => setShowWizard(false)}
        />
      )}
    </div>
  );
}

// Review card component
function ReviewCard({ review: rev }: { review: { id: string; authorName: string; authorAvatar: string; rating: number; date: string; body: string; helpful: number; verified: boolean } }) {
  const { toast } = useToast();
  return (
    <div className="card p-4 space-y-3 animate-fade-in">
      <div className="flex items-start gap-3">
        <img
          src={rev.authorAvatar}
          alt={`${rev.authorName}'s avatar`}
          className="w-9 h-9 flex-shrink-0 object-cover"
          loading="lazy"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-sm text-ink-primary font-serif">{rev.authorName}</span>
            {rev.verified && (
              <Badge variant="open" className="text-xs">✓ Verified diner</Badge>
            )}
          </div>
          <div className="flex items-center gap-2 mt-0.5">
            <StarRating rating={rev.rating} showNumber={false} size="sm" />
            <span className="text-xs text-ink-muted">{new Date(rev.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
          </div>
        </div>
      </div>
      <p className="text-sm text-ink-secondary leading-relaxed">{rev.body}</p>
      <div className="flex items-center gap-3">
        <button
          className="flex items-center gap-1.5 text-xs text-ink-muted hover:text-brand-deep transition-colors font-serif"
          onClick={() => toast('Marked as helpful', 'success')}
        >
          <ThumbsUp className="w-3 h-3" /> Helpful ({rev.helpful})
        </button>
      </div>
    </div>
  );
}

// ── Write a Review component ─────────────────────────────────────────────────
// HCI: Locus of Control (user can dismiss), Error Prevention (min length check),
//      Progressive Disclosure (collapsed until clicked), Social Proof incentive
interface WriteReviewProps {
  restaurantId: string;
  restaurantName: string;
  user: { name: string; email: string; avatarInitials: string } | null;
  onToast: (msg: string, type: 'success' | 'info' | 'error') => void;
}

function WriteReview({ restaurantName, user, onToast }: WriteReviewProps) {
  const [open,      setOpen]      = useState(false);
  const [rating,    setRating]    = useState(0);
  const [hovered,   setHovered]   = useState(0);
  const [body,      setBody]      = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState('');

  const handleSubmit = async () => {
    if (rating === 0)      { setError('Please select a star rating.'); return; }
    if (body.trim().length < 20) { setError('Please write at least 20 characters.'); return; }
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    setLoading(false);
    setSubmitted(true);
    onToast('Your review has been submitted — thank you!', 'success');
  };

  // If not signed in, show a gentle prompt
  if (!user) {
    return (
      <div className="border border-dashed border-cream-border bg-cream-surface p-5 text-center rounded-none mb-4">
        <PenLine className="w-6 h-6 text-ink-light mx-auto mb-2" />
        <p className="text-sm text-ink-muted font-serif">
          <strong className="text-ink-primary">Sign in</strong> to write a review for {restaurantName}.
        </p>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="card p-5 border-brand-primary/30 bg-brand-light/20 mb-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center flex-shrink-0">
          <Send className="w-4 h-4 text-emerald-600" />
        </div>
        <div>
          <p className="text-sm font-semibold text-ink-primary font-serif">Review submitted!</p>
          <p className="text-xs text-ink-muted font-serif mt-0.5">Thanks {user.name}, your review is pending moderation.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-4">
      {!open ? (
        <button
          onClick={() => setOpen(true)}
          className="w-full flex items-center gap-3 px-5 py-4 border border-dashed border-cream-border
                     bg-white hover:border-brand-primary hover:bg-brand-light/10 transition-colors duration-200 group"
        >
          <div className="w-8 h-8 rounded-full bg-brand-primary text-white text-xs font-semibold
                          flex items-center justify-center flex-shrink-0 font-serif">
            {user.avatarInitials}
          </div>
          <span className="text-sm text-ink-muted font-serif group-hover:text-ink-primary transition-colors">
            Write a review for {restaurantName}…
          </span>
          <PenLine className="w-4 h-4 text-ink-light ml-auto group-hover:text-brand-primary transition-colors" />
        </button>
      ) : (
        <div className="card p-5 border-brand-primary/20 animate-fade-in space-y-4">
          {/* Header */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-brand-primary text-white text-xs font-semibold
                            flex items-center justify-center flex-shrink-0 font-serif">
              {user.avatarInitials}
            </div>
            <div>
              <p className="text-sm font-semibold text-ink-primary font-serif">{user.name}</p>
              <p className="text-xs text-ink-muted font-serif">Writing a review</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="ml-auto text-ink-light hover:text-ink-muted transition-colors text-xs font-serif"
              aria-label="Cancel review"
            >
              Cancel
            </button>
          </div>

          {/* Star picker */}
          <div>
            <p className="eyebrow text-xs mb-2">Your Rating</p>
            <div className="flex items-center gap-1" role="radiogroup" aria-label="Star rating">
              {[1, 2, 3, 4, 5].map(s => (
                <button
                  key={s}
                  onClick={() => setRating(s)}
                  onMouseEnter={() => setHovered(s)}
                  onMouseLeave={() => setHovered(0)}
                  aria-label={`${s} star${s > 1 ? 's' : ''}`}
                  className="transition-transform hover:scale-110 duration-150"
                >
                  <Star
                    className={clsx(
                      'w-7 h-7 transition-colors duration-150',
                      s <= (hovered || rating)
                        ? 'fill-brand-primary text-brand-primary'
                        : 'text-cream-border',
                    )}
                  />
                </button>
              ))}
              {rating > 0 && (
                <span className="ml-2 text-sm text-ink-muted font-serif">
                  {['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'][rating]}
                </span>
              )}
            </div>
          </div>

          {/* Text area */}
          <div>
            <label htmlFor="review-body" className="eyebrow block mb-2">Your Review</label>
            <textarea
              id="review-body"
              rows={4}
              value={body}
              onChange={e => { setBody(e.target.value); setError(''); }}
              placeholder={`Tell others about your experience at ${restaurantName}…`}
              className="input-field resize-none text-sm leading-relaxed"
              maxLength={1000}
            />
            <div className="flex justify-between mt-1">
              {error
                ? <p className="text-xs text-brand-danger font-serif">{error}</p>
                : <span />}
              <p className="text-xs text-ink-light font-serif tabular-nums">{body.length}/1000</p>
            </div>
          </div>

          <Button fullWidth onClick={handleSubmit} loading={loading}
            iconRight={!loading ? <Send className="w-4 h-4" /> : undefined}>
            Submit Review
          </Button>
        </div>
      )}
    </div>
  );
}

