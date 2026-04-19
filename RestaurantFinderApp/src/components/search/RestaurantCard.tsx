// RestaurantCard — Gestalt Proximity, Cialdini (Scarcity, Authority, Social Proof),
//                  Von Restorff badges, Fitts' Law (full-card click), Dual-Coding
// FIX: heart now uses FavouritesContext so saves persist across pages
import { useNavigate } from 'react-router-dom';
import { MapPin, Clock, Award, UtensilsCrossed, Heart } from 'lucide-react';
import clsx from 'clsx';
import type { Restaurant } from '../../types';
import { StarRating } from '../ui/StarRating';
import { Badge } from '../ui/Badge';
import { useFavourites } from '../../context/FavouritesContext';
import { useToast } from '../../context/ToastContext';

interface RestaurantCardProps {
  restaurant: Restaurant;
  view?: 'grid' | 'list';
}

const priceLevels: Record<number, string> = { 1: '$', 2: '$$', 3: '$$$', 4: '$$$$' };

export function RestaurantCard({ restaurant: r, view = 'grid' }: RestaurantCardProps) {
  const navigate    = useNavigate();
  const { has, toggle } = useFavourites();
  const { toast }   = useToast();
  const isFav       = has(r.id);

  const handleClick   = () => navigate(`/restaurant/${r.id}`);
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleClick(); }
  };

  const handleFav = (e: React.MouseEvent) => {
    e.stopPropagation();   // don't navigate to restaurant page
    toggle(r.id);
    toast(isFav ? 'Removed from saved restaurants' : 'Saved to favourites!', isFav ? 'info' : 'success');
  };

  if (view === 'list') return <ListCard r={r} onClick={handleClick} onKeyDown={handleKeyDown} isFav={isFav} onFav={handleFav} />;

  return (
    <article
      role="article"
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      aria-label={`${r.name} — ${r.cuisine}, rated ${r.rating} out of 5`}
      className={clsx(
        'card overflow-hidden cursor-pointer group flex flex-col',
        'hover:shadow-card-hover hover:-translate-y-0.5',
        'transition-all duration-300 focus-visible:ring-2 focus-visible:ring-brand-primary animate-fade-in',
      )}
    >
      {/* Hero image */}
      <div className="relative h-48 overflow-hidden flex-shrink-0 bg-cream-surface">
        <img
          src={r.heroImage}
          alt={`Interior or food photo of ${r.name}`}
          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        {/* Badges — Von Restorff */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {r.isPopular  && <Badge variant="popular" dot>Acclaimed</Badge>}
          {r.isTrending && <Badge variant="trending" dot>Trending</Badge>}
          {r.awards.length > 0 && (
            <Badge variant="award">
              <Award className="w-3 h-3" />
              {r.awards[0].split(' ').slice(0, 2).join(' ')}
            </Badge>
          )}
        </div>

        {/* Open/Closed dot */}
        <div className="absolute top-3 right-3" aria-label={r.isOpen ? 'Open' : 'Closed'}>
          <span
            title={r.isOpen ? `Open until ${r.openUntil}` : 'Closed'}
            className={`inline-block w-3 h-3 rounded-full border-2 border-white shadow-sm
                        ${r.isOpen ? 'bg-emerald-500' : 'bg-red-500'}`}
          />
        </div>

        {/* ── Favourite heart — bottom-left ──────────────────────── */}
        <button
          onClick={handleFav}
          className={clsx(
            'absolute bottom-3 left-3 w-8 h-8 flex items-center justify-center',
            'bg-white/90 hover:bg-white transition-colors duration-200 shadow-sm',
            isFav ? 'text-brand-primary' : 'text-ink-muted hover:text-brand-primary',
          )}
          aria-label={isFav ? 'Remove from favourites' : 'Save to favourites'}
          aria-pressed={isFav}
        >
          <Heart className={clsx('w-4 h-4 transition-transform duration-200', isFav && 'fill-current scale-110')} />
        </button>

        {/* Cuisine icon overlay */}
        <div className="absolute bottom-3 right-3 w-8 h-8 bg-white/90 flex items-center justify-center">
          <UtensilsCrossed className="w-4 h-4 text-brand-primary" strokeWidth={1.5} />
        </div>
      </div>

      {/* Card body */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div>
          <h3 className="text-lg font-semibold text-ink-primary group-hover:text-brand-deep
                         transition-colors truncate font-serif" title={r.name}>
            {r.name}
          </h3>
          <p className="text-sm text-ink-muted mt-0.5 tracking-wide">{r.cuisine} · {priceLevels[r.priceLevel]}</p>
        </div>

        <StarRating rating={r.rating} reviewCount={r.reviewCount} size="sm" />

        <div className="flex items-center gap-3 text-sm text-ink-muted">
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" /> {r.distance} km
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> {r.openUntil}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {r.tags.slice(0, 3).map(tag => (
            <span key={tag}
              className="px-2 py-0.5 text-xs bg-cream-surface text-ink-muted border border-cream-border font-serif">
              {tag}
            </span>
          ))}
        </div>

        {/* Scarcity — Cialdini urgency */}
        {r.isOpen && r.tablesAvailable <= 5 && (
          <div className="mt-auto pt-2 border-t border-cream-border">
            <Badge variant="scarcity">
              Only {r.tablesAvailable} {r.tablesAvailable === 1 ? 'table' : 'tables'} left tonight
            </Badge>
          </div>
        )}
      </div>
    </article>
  );
}

function ListCard({ r, onClick, onKeyDown, isFav, onFav }: {
  r: Restaurant;
  onClick: () => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  isFav: boolean;
  onFav: (e: React.MouseEvent) => void;
}) {
  return (
    <article
      role="article"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={onKeyDown}
      aria-label={`${r.name}, ${r.cuisine}`}
      className="card overflow-hidden cursor-pointer group hover:shadow-card-hover
                 transition-all duration-300 flex flex-row animate-fade-in
                 focus-visible:ring-2 focus-visible:ring-brand-primary"
    >
      <div className="w-36 sm:w-44 flex-shrink-0 relative overflow-hidden bg-cream-surface">
        <img
          src={r.heroImage}
          alt={`${r.name}`}
          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
          loading="lazy"
        />
        {r.isPopular && (
          <div className="absolute top-2 left-2"><Badge variant="popular" dot>Acclaimed</Badge></div>
        )}
        {/* Fav heart in list view */}
        <button
          onClick={onFav}
          className={clsx(
            'absolute bottom-2 right-2 w-7 h-7 flex items-center justify-center bg-white/90 shadow-sm',
            isFav ? 'text-brand-primary' : 'text-ink-muted hover:text-brand-primary',
          )}
          aria-label={isFav ? 'Remove from favourites' : 'Save to favourites'}
          aria-pressed={isFav}
        >
          <Heart className={clsx('w-3.5 h-3.5', isFav && 'fill-current')} />
        </button>
      </div>
      <div className="p-4 flex flex-col gap-2 flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="text-base font-semibold text-ink-primary truncate group-hover:text-brand-deep
                           transition-colors font-serif">
              {r.name}
            </h3>
            <p className="text-sm text-ink-muted tracking-wide">{r.cuisine} · {priceLevels[r.priceLevel]}</p>
          </div>
          <span
            title={r.isOpen ? `Open until ${r.openUntil}` : 'Closed'}
            aria-label={r.isOpen ? 'Open' : 'Closed'}
            className={`inline-block flex-shrink-0 mt-1.5 w-3 h-3 rounded-full border-2 border-white shadow-sm
                        ${r.isOpen ? 'bg-emerald-500' : 'bg-red-500'}`}
          />
        </div>
        <StarRating rating={r.rating} reviewCount={r.reviewCount} size="sm" />
        <p className="text-sm text-ink-muted line-clamp-2 leading-relaxed font-serif">{r.shortDescription}</p>
        <div className="flex items-center gap-3 text-sm text-ink-muted mt-auto">
          <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {r.distance} km</span>
          {r.tablesAvailable <= 5 && r.isOpen && (
            <Badge variant="scarcity">Only {r.tablesAvailable} left</Badge>
          )}
        </div>
      </div>
    </article>
  );
}
