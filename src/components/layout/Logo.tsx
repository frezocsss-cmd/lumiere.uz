import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

export function Logo({ light = false, onClick }: { light?: boolean; onClick?: () => void }) {
  return (
    <Link to="/" onClick={onClick} className="group inline-flex items-center gap-3" aria-label="LUMIÈRE bosh sahifa">
      <span className={cn('flex h-9 w-9 items-center justify-center rounded-full border', light ? 'border-ivory/50' : 'border-gold/60')}>
        <span className={cn('font-serif text-lg leading-none', light ? 'text-ivory' : 'text-gold-dark')}>L</span>
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn('font-serif text-[22px] tracking-[0.14em]', light ? 'text-ivory' : 'text-ink')}>
          LUMIÈRE
        </span>
        <span className={cn('mt-1 text-[8px] font-bold tracking-[0.36em]', light ? 'text-ivory/60' : 'text-gold')}>
          BEAUTY STUDIO
        </span>
      </span>
    </Link>
  );
}
