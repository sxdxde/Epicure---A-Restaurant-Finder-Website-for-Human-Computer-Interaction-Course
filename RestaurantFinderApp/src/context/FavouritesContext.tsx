// FavouritesContext — persists favourites to localStorage
// HCI: User Control & Freedom, S3 Informative Feedback
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

const LS_KEY = 'epicure_favourites';

interface FavCtx {
  ids: Set<string>;
  toggle: (id: string) => void;
  has: (id: string) => boolean;
}

const FavouritesContext = createContext<FavCtx | null>(null);

export function FavouritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      return raw ? new Set<string>(JSON.parse(raw)) : new Set<string>();
    } catch { return new Set<string>(); }
  });

  useEffect(() => {
    try { localStorage.setItem(LS_KEY, JSON.stringify([...ids])); } catch { /* noop */ }
  }, [ids]);

  const toggle = useCallback((id: string) => {
    setIds(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const has = useCallback((id: string) => ids.has(id), [ids]);

  return (
    <FavouritesContext.Provider value={{ ids, toggle, has }}>
      {children}
    </FavouritesContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useFavourites() {
  const ctx = useContext(FavouritesContext);
  if (!ctx) throw new Error('useFavourites must be inside FavouritesProvider');
  return ctx;
}
