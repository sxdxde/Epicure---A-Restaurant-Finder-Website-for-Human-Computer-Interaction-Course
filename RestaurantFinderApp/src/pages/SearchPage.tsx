// SearchPage — Hick's Law (filter toggle), Miller 7±2, N1 Visibility,
//              S8 Reduce STM Load (active chips), N3 User Control, Gestalt Proximity
import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Grid3X3, List, X, ChevronDown, MapPin } from 'lucide-react';
import clsx from 'clsx';
import { RESTAURANTS, CUISINE_TYPES } from '../data/restaurants';
import { CITIES } from '../data/cities';
import { RestaurantCard } from '../components/search/RestaurantCard';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { ShowMoreGrid } from '../components/ui/ShowMoreGrid';
import type { SearchFilters, SortOption, PriceLevel, CuisineType } from '../types';

// Map city name → app CuisineType (using CITIES data)
function cuisineForCity(cityName: string): CuisineType | null {
  const city = CITIES.find(c => c.name.toLowerCase() === cityName.toLowerCase());
  if (!city) return null;
  // city.cuisine must be a valid CuisineType in our data
  const valid: CuisineType[] = [
    'Japanese','French','Indian','Italian','Chinese','Korean',
    'Mexican','Thai','Greek','American','Mediterranean',
    'Middle Eastern','Brazilian','Turkish',
  ];
  return valid.includes(city.cuisine as CuisineType)
    ? (city.cuisine as CuisineType)
    : null;
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'relevance',    label: 'Best Match'     },
  { value: 'rating',       label: 'Highest Rated'  },
  { value: 'distance',     label: 'Nearest First'  },
  { value: 'price_low',    label: 'Price: Low–High' },
  { value: 'price_high',   label: 'Price: High–Low' },
  { value: 'most_reviewed',label: 'Most Reviewed'   },
];

const DEFAULT_FILTERS: SearchFilters = {
  query: '', cuisines: [], priceRange: [], minRating: 0,
  maxDistance: 10, openNow: false, hasAvailability: false, sortBy: 'relevance',
};

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters]  = useState<SearchFilters>({
    ...DEFAULT_FILTERS,
    query:   searchParams.get('q') ?? '',
    openNow: searchParams.get('openNow') === 'true',
  });
  const [viewMode,  setViewMode]  = useState<'grid' | 'list'>('grid');
  const [filterOpen,setFilterOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Read ?city= param and derive a cuisine filter from it
  const cityParam    = searchParams.get('city') ?? '';
  const cityLabel    = cityParam;   // display label kept as city name
  const cityFilter   = cityParam ? cuisineForCity(cityParam) : null;

  useEffect(() => {
    setIsLoading(true);
    const t = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(t);
  }, [filters, cityParam]);

  useEffect(() => {
    const q = searchParams.get('q');
    if (q) setFilters(f => ({ ...f, query: q }));
  }, [searchParams]);

  const results = useMemo(() => {
    let list = [...RESTAURANTS];
    if (filters.query) {
      const q = filters.query.toLowerCase();
      list = list.filter(r =>
        r.name.toLowerCase().includes(q) ||
        r.cuisine.toLowerCase().includes(q) ||
        r.tags.some(t => t.toLowerCase().includes(q)),
      );
    }
    // City param overrides / supplements the cuisine filter from the panel
    const effectiveCuisines = [
      ...filters.cuisines,
      ...(cityFilter && !filters.cuisines.includes(cityFilter) ? [cityFilter] : []),
    ];
    if (effectiveCuisines.length > 0) list = list.filter(r => effectiveCuisines.includes(r.cuisine));
    if (filters.priceRange.length > 0) list = list.filter(r => filters.priceRange.includes(r.priceLevel as PriceLevel));
    if (filters.minRating > 0)         list = list.filter(r => r.rating >= filters.minRating);
    if (filters.openNow)               list = list.filter(r => r.isOpen);
    if (filters.hasAvailability)       list = list.filter(r => r.tablesAvailable > 0);
    list = list.filter(r => r.distance <= filters.maxDistance);
    switch (filters.sortBy) {
      case 'rating':        list.sort((a, b) => b.rating - a.rating); break;
      case 'distance':      list.sort((a, b) => a.distance - b.distance); break;
      case 'price_low':     list.sort((a, b) => a.priceLevel - b.priceLevel); break;
      case 'price_high':    list.sort((a, b) => b.priceLevel - a.priceLevel); break;
      case 'most_reviewed': list.sort((a, b) => b.reviewCount - a.reviewCount); break;
    }
    return list;
  }, [filters, cityFilter]);

  const activeChips: { label: string; onRemove: () => void }[] = [
    ...filters.cuisines.map(c => ({
      label: c,
      onRemove: () => setFilters(f => ({ ...f, cuisines: f.cuisines.filter(x => x !== c) })),
    })),
    ...filters.priceRange.map(p => ({
      label: '$'.repeat(p),
      onRemove: () => setFilters(f => ({ ...f, priceRange: f.priceRange.filter(x => x !== p) })),
    })),
    ...(filters.openNow ? [{ label: 'Open Now', onRemove: () => setFilters(f => ({ ...f, openNow: false })) }] : []),
    ...(filters.minRating > 0 ? [{ label: `${filters.minRating}+ stars`, onRemove: () => setFilters(f => ({ ...f, minRating: 0 })) }] : []),
  ];

  const hasFilters = activeChips.length > 0;
  const clearAll   = () => { setFilters(DEFAULT_FILTERS); setSearchParams({}); };

  return (
    <div className="min-h-screen bg-cream-base pt-16 font-serif">

      {/* Toolbar */}
      <div className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-cream-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-3">
          <div className="flex items-center gap-3">

            {/* Search input */}
            <div className="relative flex-1 min-w-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-ink-light pointer-events-none" />
              <input
                type="search"
                value={filters.query}
                onChange={e => setFilters(f => ({ ...f, query: e.target.value }))}
                placeholder="Search cuisines, dishes or restaurants…"
                aria-label="Search"
                className="input-field pl-9 h-10 text-sm"
              />
            </div>

            {/* Filter toggle — Hick's Law: hidden until needed */}
            <button
              onClick={() => setFilterOpen(v => !v)}
              aria-label="Toggle filters"
              aria-expanded={filterOpen}
              className={clsx(
                'flex items-center gap-2 h-10 px-4 text-sm font-serif border transition-colors duration-200',
                hasFilters
                  ? 'border-brand-primary text-brand-deep bg-brand-light/30'
                  : 'border-cream-border text-ink-secondary hover:border-brand-primary hover:text-ink-primary bg-white',
              )}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Filters
              {hasFilters && (
                <span className="w-5 h-5 rounded-full bg-brand-primary text-white text-xs
                                 flex items-center justify-center font-sans">
                  {activeChips.length}
                </span>
              )}
            </button>

            {/* Sort */}
            <div className="relative hidden sm:block">
              <select
                value={filters.sortBy}
                onChange={e => setFilters(f => ({ ...f, sortBy: e.target.value as SortOption }))}
                aria-label="Sort results"
                className="input-field h-10 text-sm pr-8 appearance-none cursor-pointer"
              >
                {SORT_OPTIONS.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-ink-light pointer-events-none" />
            </div>

            {/* View toggle */}
            <div className="flex items-center gap-0.5 border border-cream-border bg-white p-0.5">
              {(['grid', 'list'] as const).map(v => (
                <button
                  key={v}
                  onClick={() => setViewMode(v)}
                  aria-label={`${v} view`}
                  aria-pressed={viewMode === v}
                  className={clsx(
                    'p-2 transition-colors duration-200',
                    viewMode === v ? 'bg-brand-primary text-white' : 'text-ink-muted hover:text-ink-primary',
                  )}
                >
                  {v === 'grid' ? <Grid3X3 className="w-3.5 h-3.5" /> : <List className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          </div>

          {/* Active filter chips — S8 Reduce STM Load */}
          {hasFilters && (
            <div className="flex items-center gap-2 mt-2.5 flex-wrap">
              <span className="eyebrow">Active:</span>
              {activeChips.map(chip => (
                <button
                  key={chip.label}
                  onClick={chip.onRemove}
                  className="flex items-center gap-1.5 px-3 py-0.5 text-xs font-serif
                             bg-brand-light/50 text-brand-deep border border-brand-primary/30
                             hover:bg-brand-light/80 transition-colors"
                  aria-label={`Remove filter: ${chip.label}`}
                >
                  {chip.label} <X className="w-3 h-3" />
                </button>
              ))}
              <button
                onClick={clearAll}
                className="text-xs text-ink-muted hover:text-brand-danger transition-colors font-serif underline ml-1"
              >
                Clear all
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Filter panel — slide in from right, toggle only */}
      {filterOpen && (
        <div className="fixed inset-0 z-40" role="dialog" aria-label="Search filters" aria-modal="true">
          <div
            className="absolute inset-0 bg-ink-primary/10"
            onClick={() => setFilterOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white border-l border-cream-border
                          overflow-y-auto shadow-modal animate-slide-up">
            <div className="flex items-center justify-between px-6 py-4 border-b border-cream-border sticky top-0 bg-white">
              <h2 className="text-base font-semibold text-ink-primary font-serif tracking-wide">Refine Results</h2>
              <button
                onClick={() => setFilterOpen(false)}
                className="p-1.5 text-ink-muted hover:text-ink-primary transition-colors"
                aria-label="Close filters"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6">
              <FilterPanel filters={filters} onChange={setFilters} />
            </div>
            <div className="p-6 border-t border-cream-border sticky bottom-0 bg-white">
              <Button fullWidth onClick={() => setFilterOpen(false)}>
                Show {results.length} result{results.length !== 1 ? 's' : ''}
              </Button>
              {hasFilters && (
                <button onClick={clearAll} className="w-full text-xs text-ink-muted hover:text-brand-danger mt-3 font-serif underline">
                  Clear all filters
                </button>
              )}
            </div>
          </div>
        </div>
      )}
      <main id="main-content" className="max-w-7xl mx-auto px-6 lg:px-10 py-8">
        {/* City context banner — shown when navigating from globe */}
        {cityLabel && (
          <div className="flex items-center justify-between mb-5 px-4 py-3 bg-brand-light/40 border border-brand-primary/30">
            <div className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-brand-primary flex-shrink-0" />
              <span className="text-sm font-serif text-ink-primary">
                Showing <span className="font-semibold">{cityFilter ?? 'all'} cuisine</span>
                {' '}inspired by <span className="font-semibold">{cityLabel}</span>
              </span>
            </div>
            <button
              onClick={() => setSearchParams({})}
              className="flex items-center gap-1 text-xs text-ink-muted hover:text-brand-danger transition-colors font-serif"
              aria-label="Remove city filter"
            >
              <X className="w-3.5 h-3.5" /> Clear
            </button>
          </div>
        )}

        {/* Result count */}
        <div className="mb-6">
          <p className="text-sm text-ink-muted font-serif" role="status" aria-live="polite">
            {isLoading ? 'Searching…' : (
              <>
                <span className="font-semibold text-ink-primary">{results.length}</span>
                {' '}restaurant{results.length !== 1 ? 's' : ''} found
                {filters.query && <> for "<em>{filters.query}</em>"</>}
              </>
            )}
          </p>
        </div>


        {/* Loading skeleton */}
        {isLoading ? (
          <div className={clsx('gap-5', viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'flex flex-col')}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className={clsx('card overflow-hidden', viewMode === 'grid' ? 'h-80' : 'h-32 flex flex-row')}>
                <div className={clsx('skeleton', viewMode === 'grid' ? 'h-48 w-full' : 'w-36 h-full')} />
                <div className="p-4 flex flex-col gap-2 flex-1">
                  <div className="skeleton h-4 w-3/4" />
                  <div className="skeleton h-3 w-1/2" />
                  <div className="skeleton h-3 w-2/3" />
                </div>
              </div>
            ))}
          </div>
        ) : results.length === 0 ? (
          /* Empty state */
          <div className="text-center py-24">
            <div className="w-14 h-14 bg-cream-surface border border-cream-border flex items-center justify-center mx-auto mb-5">
              <SlidersHorizontal className="w-6 h-6 text-ink-light" />
            </div>
            <h3 className="text-xl font-semibold text-ink-primary mb-2">No restaurants found</h3>
            <p className="text-ink-muted mb-8 text-sm">Try adjusting your filters or searching for a different cuisine.</p>
            <Button onClick={clearAll}>Clear All Filters</Button>
          </div>
        ) : (
          <ShowMoreGrid
            items={results}
            gridClassName={clsx(
              'gap-5',
              viewMode === 'grid'
                ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'
                : 'flex flex-col',
            )}
            renderItem={(r) => <RestaurantCard restaurant={r} view={viewMode} />}
            expandLabel="Discover More Restaurants"
          />
        )}
      </main>
    </div>
  );
}

// ── Filter Panel ────────────────────────────────────────────────────────────

function FilterPanel({ filters, onChange }: {
  filters: SearchFilters;
  onChange: (f: SearchFilters) => void;
}) {
  const toggle = <T,>(field: keyof SearchFilters, value: T) => {
    const arr = filters[field] as T[];
    onChange({ ...filters, [field]: arr.includes(value) ? arr.filter(x => x !== value) : [...arr, value] });
  };

  return (
    <div className="space-y-7">

      <FilterGroup label="Availability">
        <CheckRow
          label="Open Now"
          checked={filters.openNow}
          onChange={v => onChange({ ...filters, openNow: v })}
          badge={<Badge variant="open" dot>Live</Badge>}
        />
        <CheckRow
          label="Has tables tonight"
          checked={filters.hasAvailability}
          onChange={v => onChange({ ...filters, hasAvailability: v })}
        />
      </FilterGroup>

      <FilterGroup label="Minimum Rating">
        {[0, 4, 4.5, 4.8].map(r => (
          <label key={r} className="flex items-center gap-3 cursor-pointer group">
            <input
              type="radio"
              name="minRating"
              checked={filters.minRating === r}
              onChange={() => onChange({ ...filters, minRating: r })}
              className="accent-brand-primary"
            />
            <span className="text-sm text-ink-secondary group-hover:text-ink-primary transition-colors font-serif">
              {r === 0 ? 'Any rating' : `${r} stars and above`}
            </span>
          </label>
        ))}
      </FilterGroup>

      <FilterGroup label="Price Range">
        {([1, 2, 3, 4] as PriceLevel[]).map(p => (
          <CheckRow
            key={p}
            label={`${'$'.repeat(p)} · ${['Budget', 'Moderate', 'Upscale', 'Fine Dining'][p - 1]}`}
            checked={filters.priceRange.includes(p)}
            onChange={() => toggle('priceRange', p)}
          />
        ))}
      </FilterGroup>

      <FilterGroup label={`Distance: up to ${filters.maxDistance} km`}>
        <input
          type="range"
          min={0.5} max={10} step={0.5}
          value={filters.maxDistance}
          onChange={e => onChange({ ...filters, maxDistance: Number(e.target.value) })}
          className="w-full accent-brand-primary"
          aria-label="Maximum distance"
        />
        <div className="flex justify-between text-xs text-ink-muted mt-1 font-serif">
          <span>0.5 km</span><span>10 km</span>
        </div>
      </FilterGroup>

      <FilterGroup label="Cuisine">
        <div className="space-y-2 max-h-52 overflow-y-auto no-scrollbar">
          {CUISINE_TYPES.map(c => (
            <CheckRow
              key={c}
              label={c}
              checked={filters.cuisines.includes(c as CuisineType)}
              onChange={() => toggle('cuisines', c as CuisineType)}
            />
          ))}
        </div>
      </FilterGroup>
    </div>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <h3 className="eyebrow">{label}</h3>
      {children}
      <hr className="divider pt-1" />
    </div>
  );
}

function CheckRow({
  label, checked, onChange, badge,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  badge?: React.ReactNode;
}) {
  return (
    <label className="flex items-center gap-3 cursor-pointer group">
      <input
        type="checkbox"
        checked={checked}
        onChange={e => onChange(e.target.checked)}
        className="w-3.5 h-3.5 rounded-none accent-brand-primary"
      />
      <span className="text-sm text-ink-secondary group-hover:text-ink-primary transition-colors font-serif flex-1">
        {label}
      </span>
      {badge}
    </label>
  );
}
