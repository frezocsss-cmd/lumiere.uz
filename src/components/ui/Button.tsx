import { Link } from 'react-router-dom';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'gold' | 'outline' | 'ghost' | 'light' | 'danger';
type Size = 'sm' | 'md' | 'lg';

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-ivory hover:bg-charcoal shadow-soft',
  gold: 'bg-gold text-white hover:bg-gold-dark shadow-soft',
  outline: 'border border-ink/25 text-ink hover:border-gold hover:text-gold-dark bg-transparent',
  ghost: 'text-ink hover:bg-ink/5',
  light: 'bg-white/95 text-ink hover:bg-white shadow-card',
  danger: 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200',
};

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-[12px]',
  md: 'px-6 py-3 text-[13px]',
  lg: 'px-8 py-4 text-sm',
};

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-[0.08em] uppercase transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]';

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { to?: undefined };

type LinkProps = CommonProps & { to: string; onClick?: () => void };

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  to,
  ...rest
}: ButtonProps | LinkProps) {
  const classes = cn(base, variants[variant], sizes[size], className);
  if (to) {
    return (
      <Link to={to} className={classes} onClick={(rest as LinkProps).onClick}>
        {children}
      </Link>
    );
  }
  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
