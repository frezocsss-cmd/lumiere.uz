import { ArrowUpRight, Clock, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Service } from '@/types';
import { formatPrice } from '@/lib/utils';
import { SmartImage } from '@/components/ui/SmartImage';
import { Reveal } from '@/components/ui/Reveal';

export function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  return (
    <Reveal delay={index * 70}>
      <article className="group h-full overflow-hidden rounded-[14px] border border-ink/5 bg-white shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-lux sm:rounded-2xl">
        <Link to={`/services/${service.id}`} className="block">
          <SmartImage
            src={service.imageUrl}
            alt={service.title}
            className="aspect-[5/4] w-full sm:aspect-[4/3]"
            imgClassName="group-hover:scale-110"
          />
        </Link>

        <div className="p-2.5 sm:p-6 lg:p-7">
          <div className="mb-1.5 flex items-center justify-between gap-1 sm:mb-3 sm:gap-2">
            <span className="inline-flex items-center gap-1 text-[8px] font-bold uppercase tracking-[0.1em] text-gold-dark sm:gap-1.5 sm:text-[10px] sm:tracking-[0.2em]">
              <Sparkles size={10} className="hidden sm:block" /> {service.category}
            </span>
            <span className="inline-flex shrink-0 items-center gap-0.5 text-[9px] text-muted sm:gap-1.5 sm:text-[11px]">
              <Clock size={10} className="sm:hidden" />
              <Clock size={13} className="hidden sm:block" />
              {service.durationMinutes} daqiqa
            </span>
          </div>

          <Link to={`/services/${service.id}`}>
            <h3 className="line-clamp-2 min-h-[34px] font-serif text-[15px] leading-[1.15] text-ink transition group-hover:text-gold-dark sm:min-h-0 sm:text-2xl sm:leading-[1.1]">
              {service.title}
            </h3>
          </Link>

          <p className="mt-2 hidden line-clamp-2 text-[13px] leading-6 text-muted sm:block">
            {service.shortDescription}
          </p>

          <div className="mt-2 flex flex-col gap-2 border-t border-ink/5 pt-2 sm:mt-5 sm:flex-row sm:items-center sm:justify-between sm:pt-5">
            <span className="whitespace-nowrap font-serif text-[15px] leading-none text-ink sm:text-xl">
              {formatPrice(service.price)}
            </span>
            <div className="flex items-center gap-1 sm:gap-1">
              <Link
                to={`/services/${service.id}`}
                className="hidden rounded-full px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-charcoal transition hover:text-gold-dark sm:inline-flex"
              >
                Batafsil
              </Link>
              <Link
                to={`/booking?service=${service.id}`}
                className="inline-flex w-full items-center justify-center gap-1 rounded-lg bg-ink px-2.5 py-2 text-[9px] font-bold uppercase tracking-[0.1em] text-ivory transition hover:bg-gold sm:w-auto sm:rounded-full sm:px-4 sm:py-2.5 sm:text-[10px] sm:tracking-wider"
              >
                Yozilish <ArrowUpRight size={11} className="sm:h-3 sm:w-3" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
