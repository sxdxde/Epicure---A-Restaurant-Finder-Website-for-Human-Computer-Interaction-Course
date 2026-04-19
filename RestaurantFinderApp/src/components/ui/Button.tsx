// Button — Fitts' Law (44px min), N4 Consistency, Affordance, S3 Feedback
import clsx from 'clsx';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline';
type Size    = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  icon?: ReactNode;
  iconRight?: ReactNode;
  fullWidth?: boolean;
  children: ReactNode;
}

const variantClasses: Record<Variant, string> = {
  primary:   'bg-brand-primary hover:bg-brand-deep text-white shadow-sm hover:shadow-glow-gold active:scale-[0.97]',
  secondary: 'bg-cream-surface hover:bg-cream-elevated text-ink-secondary border border-cream-border hover:border-brand-primary',
  ghost:     'bg-transparent hover:bg-cream-surface text-ink-muted hover:text-ink-primary',
  danger:    'bg-brand-danger hover:bg-red-700 text-white active:scale-[0.97]',
  outline:   'bg-transparent border border-cream-border hover:border-brand-primary text-ink-secondary hover:text-brand-deep',
};

const sizeClasses: Record<Size, string> = {
  sm: 'h-9  px-5  text-sm  gap-1.5 tracking-wide',
  md: 'h-11 px-6  text-sm  gap-2   tracking-wide',
  lg: 'h-12 px-8  text-base gap-2.5 tracking-wider',
};

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  iconRight,
  fullWidth = false,
  className,
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={clsx(
        'inline-flex items-center justify-center font-serif font-medium',
        'transition-all duration-200 ease-spring select-none',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2',
        'disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none',
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      {loading ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden />
      ) : icon}
      {children}
      {!loading && iconRight}
    </button>
  );
}
