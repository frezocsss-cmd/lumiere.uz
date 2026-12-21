import { useState } from 'react';
import { cn } from '@/lib/utils';

interface Props {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}

/** Fon rasmi bilan zaxiralangan, lazy yuklanadigan rasm. */
export function SmartImage({ src, alt, className, imgClassName, eager }: Props) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={cn('relative overflow-hidden bg-gradient-to-br from-sand via-cream to-blush/40', className)}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
        className={cn(
          'h-full w-full object-cover transition-all duration-700',
          loaded ? 'scale-100 opacity-100 blur-0' : 'scale-105 opacity-0 blur-sm',
          imgClassName,
        )}
      />
    </div>
  );
}
