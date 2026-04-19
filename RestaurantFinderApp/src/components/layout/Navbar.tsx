// Navbar — Jakob's Law (top-left logo), S1 Consistency, N4 Consistency,
//           Fitts' Law (44px targets), Universal Design (skip-link, ARIA)
import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, Heart, Menu, X, LogOut } from 'lucide-react';
import clsx from 'clsx';
import { Button } from '../ui/Button';
import { AuthModal } from '../auth/AuthModal';
import { useFavourites } from '../../context/FavouritesContext';
import { useUserSession } from '../../context/UserSessionContext';

// Font scale — stored in sessionStorage so it survives page nav
const FONT_KEY = 'epicure_fontscale';
const FONT_STEP = 1;
const FONT_MIN  = 14;
const FONT_MAX  = 24;

function getStoredScale(): number {
  try { return Number(sessionStorage.getItem(FONT_KEY)) || 18; } catch { return 18; }
}
function applyScale(size: number) {
  document.documentElement.style.fontSize = `${size}px`;
  try { sessionStorage.setItem(FONT_KEY, String(size)); } catch { /* noop */ }
}

export function Navbar() {
  const [scrolled,     setScrolled]     = useState(false);
  const [mobileOpen,   setMobileOpen]   = useState(false);
  const [authOpen,     setAuthOpen]     = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchQuery,  setSearchQuery]  = useState('');
  const [fontSize,     setFontSize]     = useState(getStoredScale);
  const navigate  = useNavigate();
  const location  = useLocation();
  const { ids }   = useFavourites();
  const { user, signOut } = useUserSession();

  const isLanding = location.pathname === '/';

  // Apply stored font scale on mount
  useEffect(() => { applyScale(fontSize); }, []);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => { setMobileOpen(false); setUserMenuOpen(false); }, [location.pathname]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const changeFont = (delta: number) => {
    setFontSize(prev => {
      const next = Math.min(FONT_MAX, Math.max(FONT_MIN, prev + delta));
      applyScale(next);
      return next;
    });
  };

  return (
    <>
      {/* Skip link — Universal Design */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[9999]
                   focus:px-4 focus:py-2 focus:bg-brand-primary focus:text-white focus:font-serif"
      >
        Skip to main content
      </a>

      <nav
        role="navigation"
        aria-label="Main navigation"
        className={clsx(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-400',
          scrolled || !isLanding
            ? 'bg-white/95 backdrop-blur-md border-b border-cream-border shadow-card'
            : 'bg-white/80 backdrop-blur-sm border-b border-cream-border',
        )}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-16 gap-4">

            {/* Logo */}
            <Link to="/" className="flex-shrink-0 group" aria-label="Epicure — Go to homepage">
              <span className="text-2xl font-semibold text-ink-primary tracking-[0.12em] uppercase
                               group-hover:text-brand-deep transition-colors duration-200 font-serif">
                Epicure
              </span>
            </Link>

            {/* Inline search — only on non-landing pages */}
            {!isLanding && (
              <form onSubmit={handleSearch} className="flex-1 max-w-xs hidden md:block" role="search">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-ink-light pointer-events-none" />
                  <input
                    id="global-search"
                    type="search"
                    placeholder="Search restaurants…"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    aria-label="Search restaurants"
                    className="input-field pl-9 h-9 text-sm"
                  />
                </div>
              </form>
            )}

            {/* Nav links */}
            <div className="hidden md:flex items-center gap-5">
              <NavLink to="/search"  label="Discover" />
              <NavLink to="/deals"   label="Deals" />
              <NavLink to="/reviews" label="Reviews" />
              <NavLink to="/awards"  label="Awards" />
              <NavLink to="/docs"    label="Help" />
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-2">

              {/* ── Font size controls — A- / A+ ───────────────────────── */}
              <div className="hidden sm:flex items-center gap-0.5 border border-cream-border bg-white">
                <button
                  onClick={() => changeFont(-FONT_STEP)}
                  disabled={fontSize <= FONT_MIN}
                  className="px-2 py-1.5 text-xs font-serif text-ink-muted hover:text-ink-primary
                             hover:bg-cream-surface disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  aria-label="Decrease font size"
                  title="Decrease font size"
                >
                  A−
                </button>
                <span className="w-px h-5 bg-cream-border" />
                <span className="px-2 text-xs text-ink-muted font-serif tabular-nums select-none">{fontSize}px</span>
                <span className="w-px h-5 bg-cream-border" />
                <button
                  onClick={() => changeFont(FONT_STEP)}
                  disabled={fontSize >= FONT_MAX}
                  className="px-2 py-1.5 text-sm font-bold font-serif text-ink-muted hover:text-ink-primary
                             hover:bg-cream-surface disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  aria-label="Increase font size"
                  title="Increase font size"
                >
                  A+
                </button>
              </div>

              {/* Favourites */}
              <Link
                to="/favourites"
                aria-label={`Saved restaurants (${ids.size})`}
                className="relative w-9 h-9 flex items-center justify-center text-ink-muted
                           hover:text-brand-primary transition-colors duration-200"
              >
                <Heart className={clsx('w-5 h-5', ids.size > 0 && 'fill-brand-primary text-brand-primary')} />
                {ids.size > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-brand-primary text-white
                                   text-[10px] flex items-center justify-center font-sans font-bold">
                    {ids.size > 9 ? '9+' : ids.size}
                  </span>
                )}
              </Link>

              {/* ── Auth: show user avatar or Sign In button ─────────── */}
              {user ? (
                <div className="relative hidden sm:block">
                  <button
                    onClick={() => setUserMenuOpen(v => !v)}
                    className="flex items-center gap-2 pl-1 pr-3 py-1 border border-cream-border
                               hover:border-brand-primary transition-colors bg-white"
                    aria-label="User menu"
                    aria-expanded={userMenuOpen}
                  >
                    {/* Initials avatar */}
                    <div className="w-7 h-7 rounded-full bg-brand-primary text-white text-xs font-semibold
                                    flex items-center justify-center flex-shrink-0 font-serif">
                      {user.avatarInitials}
                    </div>
                    <span className="text-sm font-serif text-ink-primary max-w-[100px] truncate">
                      {user.name}
                    </span>
                  </button>

                  {/* Dropdown */}
                  {userMenuOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
                      <div className="absolute right-0 top-full mt-2 w-52 bg-white border border-cream-border
                                      shadow-modal z-50 overflow-hidden">
                        <div className="px-4 py-3 border-b border-cream-border">
                          <p className="text-xs text-ink-muted font-serif">Signed in as</p>
                          <p className="text-sm font-semibold text-ink-primary font-serif truncate">{user.email}</p>
                        </div>
                        <Link
                          to="/favourites"
                          className="flex items-center gap-2 px-4 py-3 text-sm font-serif text-ink-secondary
                                     hover:text-ink-primary hover:bg-cream-surface transition-colors"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <Heart className="w-4 h-4" /> Saved Restaurants
                        </Link>
                        <button
                          onClick={() => { signOut(); setUserMenuOpen(false); }}
                          className="w-full flex items-center gap-2 px-4 py-3 text-sm font-serif text-brand-danger
                                     hover:bg-red-50 transition-colors border-t border-cream-border"
                        >
                          <LogOut className="w-4 h-4" /> Sign Out
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setAuthOpen(true)}
                  className="hidden sm:inline-flex tracking-widest text-xs uppercase"
                >
                  Sign In
                </Button>
              )}

              {/* Hamburger */}
              <button
                className="md:hidden w-9 h-9 flex items-center justify-center text-ink-secondary
                           hover:text-ink-primary transition-colors"
                onClick={() => setMobileOpen(v => !v)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={clsx(
            'md:hidden overflow-hidden transition-all duration-300 ease-spring',
            mobileOpen ? 'max-h-96' : 'max-h-0',
          )}
          aria-hidden={!mobileOpen}
        >
          <div className="px-6 pb-5 pt-3 border-t border-cream-border bg-white space-y-3">
            <form onSubmit={handleSearch} role="search">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-ink-light" />
                <input
                  type="search"
                  placeholder="Search restaurants…"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="input-field pl-9"
                  aria-label="Search restaurants"
                />
              </div>
            </form>

            {/* Mobile font controls */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-ink-muted font-serif">Text size:</span>
              <button onClick={() => changeFont(-FONT_STEP)} disabled={fontSize <= FONT_MIN}
                className="px-2 py-1 text-xs border border-cream-border text-ink-muted hover:bg-cream-surface disabled:opacity-30">A−</button>
              <span className="text-xs text-ink-muted font-serif tabular-nums">{fontSize}px</span>
              <button onClick={() => changeFont(FONT_STEP)} disabled={fontSize >= FONT_MAX}
                className="px-2 py-1 text-sm font-bold border border-cream-border text-ink-muted hover:bg-cream-surface disabled:opacity-30">A+</button>
            </div>

            <MobileNavLink to="/search"     label="Discover" />
            <MobileNavLink to="/deals"      label="Deals" />
            <MobileNavLink to="/reviews"    label="Reviews" />
            <MobileNavLink to="/awards"     label="Awards" />
            <MobileNavLink to="/favourites" label={`Saved (${ids.size})`} />
            <MobileNavLink to="/docs"       label="Help &amp; Docs" />

            {user ? (
              <div className="border-t border-cream-border pt-3 space-y-1">
                <p className="text-xs text-ink-muted font-serif">Signed in as <strong>{user.name}</strong></p>
                <button
                  onClick={() => signOut()}
                  className="flex items-center gap-2 text-sm text-brand-danger font-serif py-1"
                >
                  <LogOut className="w-3.5 h-3.5" /> Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={() => { setMobileOpen(false); setAuthOpen(true); }}
                className="w-full text-left text-base font-serif text-ink-secondary py-2 tracking-wide
                           hover:text-brand-deep transition-colors border-t border-cream-border pt-3"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Auth Modal */}
      {authOpen && <AuthModal onClose={() => setAuthOpen(false)} />}
    </>
  );
}

function NavLink({ to, label }: { to: string; label: string }) {
  const location = useLocation();
  const isActive = location.pathname === to.split('?')[0];
  return (
    <Link
      to={to}
      className={clsx(
        'text-sm font-serif tracking-widest uppercase transition-colors duration-200 py-1 whitespace-nowrap',
        isActive
          ? 'text-brand-deep border-b border-brand-primary'
          : 'text-ink-muted hover:text-ink-primary',
      )}
    >
      {label}
    </Link>
  );
}

function MobileNavLink({ to, label }: { to: string; label: string }) {
  return (
    <Link
      to={to}
      className="block text-base font-serif text-ink-secondary hover:text-brand-deep
                 transition-colors py-1 tracking-wide"
      dangerouslySetInnerHTML={{ __html: label }}
    />
  );
}
