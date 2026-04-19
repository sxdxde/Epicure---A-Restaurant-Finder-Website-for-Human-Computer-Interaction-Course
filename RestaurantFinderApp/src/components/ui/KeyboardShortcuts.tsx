// KeyboardShortcuts — Expert user accelerators (HCI: Shortcuts for experienced users, N10 Help)
// Customisable via localStorage
import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Keyboard, X, Edit2, Check } from 'lucide-react';


const LS_KEY = 'epicure_shortcuts';

interface Shortcut {
  id: string;
  label: string;
  description: string;
  keys: string;       // e.g. "g d" or "/"
  action: 'navigate' | 'focus';
  target: string;     // route or element-id
}

const DEFAULT_SHORTCUTS: Shortcut[] = [
  { id: 's1', label: 'Go to Discover',    description: 'Open the restaurant search page',  keys: 'g d', action: 'navigate', target: '/search' },
  { id: 's2', label: 'Go to Deals',       description: 'Browse current offers',             keys: 'g e', action: 'navigate', target: '/deals' },
  { id: 's3', label: 'Go to Reviews',     description: 'Community review feed',             keys: 'g r', action: 'navigate', target: '/reviews' },
  { id: 's4', label: 'Go to Awards',      description: 'Trending & Michelin restaurants',   keys: 'g a', action: 'navigate', target: '/awards' },
  { id: 's5', label: 'Go to Saved',       description: 'Your favourites collection',        keys: 'g f', action: 'navigate', target: '/favourites' },
  { id: 's6', label: 'Go Home',           description: 'Return to the landing page',        keys: 'g h', action: 'navigate', target: '/' },
  { id: 's7', label: 'Focus Search',      description: 'Jump to the search input',          keys: '/',   action: 'focus',    target: 'global-search' },
  { id: 's8', label: 'Open Docs',         description: 'Help & documentation',              keys: 'g ?', action: 'navigate', target: '/docs' },
];

function loadShortcuts(): Shortcut[] {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return DEFAULT_SHORTCUTS;
    const saved: Partial<Shortcut>[] = JSON.parse(raw);
    return DEFAULT_SHORTCUTS.map(def => {
      const override = saved.find(s => s.id === def.id);
      return override ? { ...def, keys: override.keys ?? def.keys } : def;
    });
  } catch { return DEFAULT_SHORTCUTS; }
}

export function KeyboardShortcuts() {
  const [open,      setOpen]      = useState(false);
  const [shortcuts, setShortcuts] = useState<Shortcut[]>(loadShortcuts);
  const [editId,    setEditId]    = useState<string | null>(null);
  const [editBuf,   setEditBuf]   = useState('');
  const seqRef  = useRef('');
  const timerRef = useRef<ReturnType<typeof setTimeout>>();
  const navigate  = useNavigate();

  // Persist
  useEffect(() => {
    try { localStorage.setItem(LS_KEY, JSON.stringify(shortcuts.map(({ id, keys }) => ({ id, keys })))); }
    catch { /* noop */ }
  }, [shortcuts]);

  // Global key listener
  const onKeyDown = useCallback((e: KeyboardEvent) => {
    const tag = (e.target as HTMLElement).tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key === '?' && !e.shiftKey) { setOpen(v => !v); return; }
    if (e.key === 'Escape') { setOpen(false); return; }

    clearTimeout(timerRef.current);
    seqRef.current += (seqRef.current ? ' ' : '') + e.key.toLowerCase();
    timerRef.current = setTimeout(() => { seqRef.current = ''; }, 800);

    for (const sc of shortcuts) {
      if (seqRef.current === sc.keys) {
        seqRef.current = '';
        if (sc.action === 'navigate') {
          navigate(sc.target);
        } else {
          const el = document.getElementById(sc.target) as HTMLInputElement | null;
          el?.focus();
        }
        return;
      }
    }
  }, [shortcuts, navigate]);

  useEffect(() => {
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onKeyDown]);

  const saveEdit = (id: string) => {
    setShortcuts(prev => prev.map(s => s.id === id ? { ...s, keys: editBuf.trim().toLowerCase() || s.keys } : s));
    setEditId(null);
  };

  const resetAll = () => { setShortcuts(DEFAULT_SHORTCUTS); };

  return (
    <>
      {/* Floating trigger */}
      <button
        onClick={() => setOpen(v => !v)}
        title="Keyboard Shortcuts (?)"
        aria-label="Open keyboard shortcuts"
        className="fixed bottom-6 left-6 z-50 w-11 h-11 bg-white border border-cream-border shadow-card
                   flex items-center justify-center text-ink-muted hover:text-brand-deep
                   hover:border-brand-primary transition-all duration-200 group"
      >
        <Keyboard className="w-5 h-5 group-hover:scale-110 transition-transform" />
      </button>

      {/* Panel */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-ink-primary/20 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="relative bg-white border border-cream-border shadow-modal w-full max-w-lg mx-4 animate-slide-up max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-cream-border sticky top-0 bg-white z-10">
              <div className="flex items-center gap-3">
                <Keyboard className="w-5 h-5 text-brand-primary" />
                <h2 className="text-xl font-semibold text-ink-primary">Keyboard Shortcuts</h2>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close" className="text-ink-muted hover:text-ink-primary transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-2">
              <p className="text-sm text-ink-muted mb-5 font-serif">
                Press <kbd className="px-1.5 py-0.5 bg-cream-surface border border-cream-border text-xs font-mono rounded">?</kbd> anywhere to toggle this panel.
                Click <Edit2 className="inline w-3 h-3" /> to customise a shortcut.
              </p>

              {shortcuts.map(sc => (
                <div key={sc.id}
                  className="flex items-center gap-3 py-3 px-4 border border-cream-surface hover:bg-cream-surface transition-colors group"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-base font-semibold text-ink-primary">{sc.label}</p>
                    <p className="text-xs text-ink-muted font-serif">{sc.description}</p>
                  </div>
                  {editId === sc.id ? (
                    <div className="flex items-center gap-2">
                      <input
                        autoFocus
                        value={editBuf}
                        onChange={e => setEditBuf(e.target.value)}
                        onKeyDown={e => { if (e.key === 'Enter') saveEdit(sc.id); if (e.key === 'Escape') setEditId(null); }}
                        className="w-24 px-2 py-1 text-sm font-mono border border-brand-primary outline-none bg-cream-surface"
                        placeholder={sc.keys}
                      />
                      <button onClick={() => saveEdit(sc.id)} className="text-brand-primary hover:text-brand-deep">
                        <Check className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <kbd className="px-2 py-1 bg-cream-surface border border-cream-border text-sm font-mono text-ink-secondary tracking-widest">
                        {sc.keys}
                      </kbd>
                      <button
                        onClick={() => { setEditId(sc.id); setEditBuf(sc.keys); }}
                        className="opacity-0 group-hover:opacity-100 text-ink-light hover:text-brand-primary transition-all"
                        aria-label={`Edit shortcut for ${sc.label}`}
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="px-6 pb-6 flex justify-end">
              <button onClick={resetAll} className="text-xs text-ink-muted hover:text-brand-danger underline font-serif transition-colors">
                Reset to defaults
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
