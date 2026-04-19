// LandingPage — Epicure luxury restaurant discovery
// HCI: Inverted Pyramid, Primacy Effect, Dual-Coding, Fitts' Law,
//      Cialdini Social Proof + Authority, Gestalt Figure & Ground
import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search, MapPin, ChevronDown, UtensilsCrossed,
  Award, Globe, Star, Clock, ChevronUp,
} from 'lucide-react';
import { GlobeVisualization } from '../components/globe/GlobeVisualization';
import { Button } from '../components/ui/Button';
import { CUISINE_TYPES } from '../data/restaurants';
import { CITIES } from '../data/cities';

const STATS = [
  { label: 'Curated restaurants', value: '24,000+' },
  { label: 'Verified reviews',    value: '1.2 M+'  },
  { label: 'Cities worldwide',    value: '180+'    },
];

const PRESS = ['The New York Times', 'Financial Times', 'Forbes', 'Condé Nast Traveler'];

const FEATURES = [
  {
    icon: Globe,
    title: 'Global Curation',
    desc: 'Restaurants spanning 180 cities across every continent, handpicked for authenticity and excellence.',
  },
  {
    icon: Star,
    title: 'Trusted Reviews',
    desc: 'Over 1.2 million verified reviews from discerning diners — no paid placements, no inflated scores.',
  },
  {
    icon: Clock,
    title: 'Live Availability',
    desc: 'Real-time table availability so you may secure your evening without a single phone call.',
  },
  {
    icon: Award,
    title: 'Award Recognition',
    desc: 'Michelin stars, Bib Gourmands and celebrated press accolades — all in one elegant place.',
  },
];

// Popular locations for the drop-down
const LOCATION_OPTIONS = [
  'Nearby',
  ...CITIES.map(c => c.name),
  'San Francisco', 'Los Angeles', 'Chicago', 'Miami', 'Singapore',
];

export function LandingPage() {
  const [query,           setQuery]           = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [location,        setLocation]        = useState('Nearby');
  const [showLocPicker,   setShowLocPicker]   = useState(false);
  const [locSearch,       setLocSearch]       = useState('');
  const navigate  = useNavigate();
  const inputRef  = useRef<HTMLInputElement>(null);
  const locRef    = useRef<HTMLDivElement>(null);

  const handleSearch = (q?: string, loc?: string) => {
    const term = (q ?? query).trim();
    const city = loc ?? location;
    let url = term ? `/search?q=${encodeURIComponent(term)}` : '/search';
    if (city && city !== 'Nearby') url += `${url.includes('?') ? '&' : '?'}city=${encodeURIComponent(city)}`;
    navigate(url);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch();
    if (e.key === 'Escape') setShowSuggestions(false);
  };

  // Called when user clicks a city on the globe
  const handleGlobeCityClick = (cityName: string) => {
    navigate(`/search?city=${encodeURIComponent(cityName)}`);
  };

  const suggestions = CUISINE_TYPES
    .filter(c => query && c.toLowerCase().includes(query.toLowerCase()))
    .slice(0, 6);

  const filteredLocs = LOCATION_OPTIONS
    .filter((l, i, arr) => arr.indexOf(l) === i) // unique
    .filter(l => !locSearch || l.toLowerCase().includes(locSearch.toLowerCase()));

  return (
    <div className="min-h-screen bg-cream-base font-serif">

      {/* ─── Hero ────────────────────────────────────────────────── */}
      <section
        className="min-h-screen grid grid-cols-1 lg:grid-cols-2 pt-16"
        aria-labelledby="hero-heading"
      >
        {/* Left — text content */}
        <div className="flex flex-col justify-center px-8 sm:px-14 lg:px-16 xl:px-20 py-16 lg:py-24">
          <div className="max-w-xl animate-slide-up">

            {/* Eyebrow */}
            <p className="eyebrow mb-5 flex items-center gap-2 text-sm">
              <span className="inline-block w-8 h-px bg-brand-primary" aria-hidden="true" />
              Curated fine dining discovery
            </p>

            {/* Headline */}
            <h1
              id="hero-heading"
              className="text-6xl sm:text-7xl font-semibold leading-[1.06] mb-6 text-ink-primary"
            >
              Every culture,
              <br />
              <span className="gradient-text italic">one table away.</span>
            </h1>

            <p className="text-ink-secondary text-xl leading-relaxed mb-10 max-w-md">
              Discover authentic global cuisine — from Tokyo's finest omakase to Parisian bistros —
              wherever you are in the world.
            </p>

            {/* Search — Fitts' Law: large target, prominent position */}
            <div className="relative mb-8">
              <div className="flex items-center bg-white border border-cream-border shadow-card">
                <div className="flex items-center gap-3 flex-1 px-5">
                  <Search className="w-5 h-5 text-ink-light flex-shrink-0" aria-hidden />
                  <input
                    ref={inputRef}
                    type="search"
                    value={query}
                    onChange={e => { setQuery(e.target.value); setShowSuggestions(true); }}
                    onKeyDown={handleKeyDown}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 160)}
                    placeholder="Cuisine, dish or restaurant…"
                    aria-label="Search for restaurants, cuisines or dishes"
                    aria-autocomplete="list"
                    aria-controls="search-suggestions"
                    className="flex-1 bg-transparent text-ink-primary placeholder:text-ink-light
                               outline-none border-none py-4 text-lg font-serif min-w-0"
                  />
                </div>

                {/* ── Location picker ── */}
                <div className="relative hidden sm:block" ref={locRef}>
                  <button
                    type="button"
                    onClick={() => { setShowLocPicker(v => !v); setLocSearch(''); }}
                    onBlur={() => setTimeout(() => setShowLocPicker(false), 200)}
                    aria-label="Select location"
                    aria-expanded={showLocPicker}
                    aria-haspopup="listbox"
                    className="flex items-center gap-2 px-4 h-full border-l border-cream-border
                               text-sm text-ink-secondary hover:text-ink-primary transition-colors
                               min-w-[130px] max-w-[160px]"
                  >
                    <MapPin className="w-4 h-4 text-brand-primary flex-shrink-0" aria-hidden />
                    <span className="truncate flex-1 text-left">{location}</span>
                    {showLocPicker
                      ? <ChevronUp   className="w-3.5 h-3.5 text-ink-light flex-shrink-0" />
                      : <ChevronDown className="w-3.5 h-3.5 text-ink-light flex-shrink-0" />}
                  </button>

                  {showLocPicker && (
                    <div
                      role="listbox"
                      aria-label="Select a city"
                      className="absolute right-0 top-full mt-1 w-56 bg-white border border-cream-border
                                 shadow-modal z-50 animate-slide-up max-h-72 overflow-y-auto"
                    >
                      {/* Search within locations */}
                      <div className="px-3 py-2 border-b border-cream-border sticky top-0 bg-white">
                        <input
                          type="text"
                          value={locSearch}
                          onChange={e => setLocSearch(e.target.value)}
                          placeholder="Search cities…"
                          className="w-full text-sm bg-cream-surface border border-cream-border
                                     px-3 py-1.5 outline-none font-serif text-ink-primary
                                     placeholder:text-ink-light focus:border-brand-primary"
                        />
                      </div>
                      {filteredLocs.map(loc => (
                        <button
                          key={loc}
                          role="option"
                          aria-selected={location === loc}
                          onMouseDown={() => { setLocation(loc); setShowLocPicker(false); }}
                          className={`w-full text-left px-4 py-2.5 text-sm font-serif flex items-center gap-2
                                      border-b border-cream-surface last:border-b-0 transition-colors
                                      ${location === loc
                                        ? 'text-brand-deep bg-brand-light/30'
                                        : 'text-ink-secondary hover:text-ink-primary hover:bg-cream-surface'}`}
                        >
                          <MapPin className="w-3.5 h-3.5 text-brand-primary flex-shrink-0" />
                          {loc}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <Button
                  onClick={() => handleSearch()}
                  variant="primary"
                  size="md"
                  className="m-1.5 px-6 text-base"
                  aria-label="Search"
                >
                  Find Table
                </Button>
              </div>

              {/* Autocomplete — N6 Recognition over Recall */}
              {showSuggestions && suggestions.length > 0 && (
                <div
                  id="search-suggestions"
                  role="listbox"
                  aria-label="Search suggestions"
                  className="absolute top-full left-0 right-0 bg-white border border-cream-border
                             border-t-0 shadow-card z-50 animate-slide-up"
                >
                  {suggestions.map(c => (
                    <button
                      key={c}
                      role="option"
                      aria-selected="false"
                      className="w-full text-left px-5 py-3 text-base text-ink-secondary font-serif
                                 hover:text-ink-primary hover:bg-cream-surface transition-colors
                                 flex items-center gap-3 border-b border-cream-surface last:border-b-0"
                      onMouseDown={() => handleSearch(c)}
                    >
                      <UtensilsCrossed className="w-4 h-4 text-brand-primary flex-shrink-0" />
                      {c} cuisine
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Stats — Cialdini Social Proof */}
            <div className="flex items-center gap-8 mb-6">
              {STATS.map(s => (
                <div key={s.label}>
                  <p className="text-3xl font-semibold text-ink-primary">{s.value}</p>
                  <p className="eyebrow mt-0.5 text-sm">{s.label}</p>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Right — Globe */}
        <div className="relative hidden lg:flex items-center justify-center bg-cream-surface overflow-hidden">
          {/* Subtle decorative background */}
          <div className="absolute inset-0 bg-gradient-to-br from-cream-surface to-cream-elevated" />
          <div className="relative w-full h-full max-w-2xl mx-auto p-8">
            <GlobeVisualization onCityClick={handleGlobeCityClick} />
          </div>
          {/* Caption */}
          <p className="absolute bottom-8 left-0 right-0 text-center eyebrow text-ink-light text-sm">
            Drag to explore · Click a city to discover · {STATS[2].value} cities worldwide
          </p>
        </div>
      </section>

      {/* Mobile globe section */}
      <section className="lg:hidden bg-cream-surface h-72 relative" aria-hidden="true">
        <GlobeVisualization onCityClick={handleGlobeCityClick} />
        <p className="absolute bottom-4 left-0 right-0 text-center eyebrow text-ink-light text-xs">
          Drag to explore · Tap a city to discover
        </p>
      </section>

      {/* Scroll indicator */}
      <div className="hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 animate-float">
        <ChevronDown className="w-5 h-5 text-ink-light" />
      </div>

      {/* ─── Features section ────────────────────────────────────── */}
      <section className="bg-white border-y border-cream-border px-8 sm:px-14 lg:px-20 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="eyebrow mb-4 text-sm">Why Epicure</p>
            <h2 className="text-5xl font-semibold text-ink-primary">
              Built for the discerning palate
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURES.map(f => (
              <div key={f.title} className="animate-fade-in">
                <div className="w-11 h-11 bg-cream-surface border border-cream-border flex items-center justify-center mb-5">
                  <f.icon className="w-5 h-5 text-brand-primary" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-semibold text-ink-primary mb-2">{f.title}</h3>
                <p className="text-base text-ink-secondary leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Press — Cialdini Authority ──────────────────────────── */}
      <section className="bg-cream-surface px-8 py-12 border-b border-cream-border">
        <div className="max-w-7xl mx-auto">
          <p className="text-center eyebrow mb-7 text-sm">As featured in</p>
          <div className="flex flex-wrap items-center justify-center gap-10 sm:gap-16">
            {PRESS.map(pub => (
              <span key={pub}
                className="font-serif font-semibold text-base sm:text-lg text-ink-muted
                           opacity-60 hover:opacity-100 transition-opacity tracking-wide">
                {pub}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Testimonial + CTA ───────────────────────────────────── */}
      <section className="bg-white px-8 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <div className="flex items-center justify-center gap-0.5 mb-5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-brand-primary text-brand-primary" />
            ))}
          </div>
          <blockquote className="text-3xl sm:text-4xl font-light text-ink-primary italic leading-snug mb-4">
            "Epicure completely changed how I discover restaurants when travelling."
          </blockquote>
          <p className="eyebrow mb-12 text-sm">4.9 / 5 · 80,000+ App Store ratings</p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" onClick={() => navigate('/search')}>
              <Search className="w-5 h-5" />
              Find Restaurants Near Me
            </Button>
            <Button variant="outline" size="lg" onClick={() => navigate('/search')}>
              Browse All Cuisines
            </Button>
          </div>
        </div>
      </section>

      {/* ─── Footer ──────────────────────────────────────────────── */}
      <footer className="bg-cream-surface border-t border-cream-border px-8 py-10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-base font-semibold text-ink-primary tracking-[0.12em] uppercase font-serif">
            Epicure
          </span>
          <p className="text-sm text-ink-light text-center">
            © {new Date().getFullYear()} Epicure. All rights reserved. WCAG 2.1 AA compliant.
          </p>
          <div className="flex gap-5">
            {['Privacy', 'Terms', 'Accessibility'].map(l => (
              <a key={l} href="#" className="text-sm text-ink-muted hover:text-ink-primary transition-colors font-serif">
                {l}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
