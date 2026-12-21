import { cn } from '@/lib/utils';

interface Props {
  eyebrow: string;
  title: string;
  description?: string;
  center?: boolean;
  light?: boolean;
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, center, light, className }: Props) {
  return (
    <div className={cn(center && 'mx-auto max-w-2xl text-center', className)}>
      <div className={cn('mb-4 flex items-center gap-3', center && 'justify-center')}>
        <span className="h-px w-8 bg-gold" />
        <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-gold-dark">
          {eyebrow}
        </span>
      </div>
      <h2
        className={cn(
          'font-serif text-4xl leading-[1.1] tracking-tight sm:text-5xl',
          light ? 'text-ivory' : 'text-ink',
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn('mt-5 max-w-xl text-[15px] leading-7', center && 'mx-auto', light ? 'text-ivory/70' : 'text-muted')}>
          {description}
        </p>
      )}
    </div>
  );
}
