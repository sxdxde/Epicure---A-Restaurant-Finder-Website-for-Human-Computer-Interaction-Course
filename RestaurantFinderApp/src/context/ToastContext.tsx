// Toast System — S3 Informative Feedback + S4 Closure
// N1 Visibility of System Status: always show what just happened
import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react';
import clsx from 'clsx';
import type { Toast, ToastVariant } from '../types';

interface ToastContextValue {
  toast: (message: string, variant?: ToastVariant, duration?: number) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

// eslint-disable-next-line react-refresh/only-export-components
export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be inside ToastProvider');
  return ctx;
}

const icons: Record<ToastVariant, string> = {
  success: '✓', error: '✕', warning: '⚠', info: 'ℹ',
};
const styles: Record<ToastVariant, string> = {
  success: 'border-brand-success/40 bg-brand-success/10 text-brand-success',
  error:   'border-brand-danger/40  bg-brand-danger/10  text-brand-danger',
  warning: 'border-yellow-500/40    bg-yellow-500/10    text-yellow-400',
  info:    'border-brand-secondary/40 bg-brand-secondary/10 text-brand-secondary',
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const idRef = useRef(0);

  const toast = useCallback((message: string, variant: ToastVariant = 'info', duration = 3500) => {
    const id = String(++idRef.current);
    setToasts(prev => [...prev, { id, message, variant, duration }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), duration);
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      {/* Toast container — top-right, above all content */}
      <div
        className="fixed top-4 right-4 z-[9999] flex flex-col gap-2 pointer-events-none"
        role="status"
        aria-live="polite"
        aria-atomic="false"
      >
        {toasts.map(t => (
          <div
            key={t.id}
            className={clsx(
              'pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl border',
              'backdrop-blur-sm shadow-modal animate-slide-up',
              'min-w-[260px] max-w-[360px]',
              'bg-dark-elevated/90',
              styles[t.variant],
            )}
          >
            <span className="text-lg font-bold w-5 flex-shrink-0 text-center">
              {icons[t.variant]}
            </span>
            <span className="text-sm font-medium text-ink-primary flex-1">{t.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
