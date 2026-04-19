// Badge — Von Restorff Effect: distinctive items remembered better
// Light-theme colour-coded semantic badges
import clsx from 'clsx';
import type { ReactNode } from 'react';

type BadgeVariant = 'popular' | 'trending' | 'open' | 'closed' | 'award' | 'scarcity' | 'veg' | 'chef' | 'default';

interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
  dot?: boolean;
}

const variantClasses: Record<BadgeVariant, string> = {
  popular:   'bg-brand-light/60   text-brand-deep   border border-brand-primary/40',
  trending:  'bg-amber-50         text-amber-700     border border-amber-200',
  open:      'bg-emerald-50/80    text-emerald-700   border border-emerald-200/60',
  closed:    'bg-red-50/80        text-red-600       border border-red-200/60',
  award:     'bg-brand-light/80   text-brand-deep    border border-brand-primary/50',
  scarcity:  'bg-red-50           text-red-600       border border-red-200',
  veg:       'bg-emerald-50       text-emerald-700   border border-emerald-200',
  chef:      'bg-amber-50         text-amber-700     border border-amber-200',
  default:   'bg-cream-surface    text-ink-muted     border border-cream-border',
};

const dotColors: Record<BadgeVariant, string> = {
  popular:  'bg-brand-primary', trending: 'bg-amber-500', open: 'bg-emerald-500',
  closed:   'bg-red-500',       award:    'bg-brand-primary', scarcity: 'bg-red-500',
  veg:      'bg-emerald-500',   chef:     'bg-amber-500',   default: 'bg-ink-light',
};

export function Badge({ variant = 'default', children, className, dot = false }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium font-serif tracking-wide',
        variantClasses[variant],
        className,
      )}
    >
      {dot && (
        <span className={clsx('w-1.5 h-1.5 rounded-full flex-shrink-0', dotColors[variant])} />
      )}
      {children}
    </span>
  );
}
