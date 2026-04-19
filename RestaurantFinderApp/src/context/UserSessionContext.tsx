// UserSessionContext — stores signed-in user for the current browser session only
// HCI: Locus of Control (user knows who they are), S3 Informative Feedback
// Uses sessionStorage so data clears on tab/window close (true session)
import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';

export interface UserSession {
  name: string;
  email: string;
  avatarInitials: string;
}

interface SessionCtx {
  user: UserSession | null;
  signIn: (user: UserSession) => void;
  signOut: () => void;
}

const LS_KEY = 'epicure_session';
const SessionContext = createContext<SessionCtx | null>(null);

function loadSession(): UserSession | null {
  try {
    const raw = sessionStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

export function UserSessionProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserSession | null>(loadSession);

  const signIn = useCallback((u: UserSession) => {
    setUser(u);
    try { sessionStorage.setItem(LS_KEY, JSON.stringify(u)); } catch { /* noop */ }
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
    try { sessionStorage.removeItem(LS_KEY); } catch { /* noop */ }
  }, []);

  return (
    <SessionContext.Provider value={{ user, signIn, signOut }}>
      {children}
    </SessionContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useUserSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useUserSession must be inside UserSessionProvider');
  return ctx;
}
