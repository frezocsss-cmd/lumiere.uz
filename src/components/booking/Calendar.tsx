import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, CircleDot } from 'lucide-react';
import type { BlockedSlot, Booking, Service, WorkingDay } from '@/types';
import { buildMonthGrid, getDayAvailability } from '@/lib/booking';
import { cn, monthNames, todayKey, weekdayShort } from '@/lib/utils';

interface Props {
  value: string | null;
  onChange: (dateKey: string) => void;
  services: Service[];
  workingDays: WorkingDay[];
  bookings: Booking[];
  blockedSlots: BlockedSlot[];
}

export function Calendar({ value, onChange, services, workingDays, bookings, blockedSlots }: Props) {
  const today = new Date();
  const [view, setView] = useState({ year: today.getFullYear(), month: today.getMonth() });
  const todayKeyStr = todayKey();

  const cells = useMemo(
    () => buildMonthGrid(view.year, view.month),
    [view.year, view.month],
  );

  const monthIndex = view.year * 12 + view.month;
  const currentIndex = today.getFullYear() * 12 + today.getMonth();
  const canPrev = monthIndex > currentIndex;
  const canNext = monthIndex < currentIndex + 3;

  const changeMonth = (delta: number) => {
    const next = new Date(view.year, view.month + delta, 1, 12);
    setView({ year: next.getFullYear(), month: next.getMonth() });
  };

  return (
    <div className="rounded-2xl border border-ink/5 bg-white p-5 shadow-soft sm:p-6">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-dark">Sana tanlash</p>
          <p className="mt-1 font-serif text-2xl text-ink">
            {monthNames[view.month]} <span className="text-muted">{view.year}</span>
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => changeMonth(-1)}
            disabled={!canPrev}
            aria-label="Oldingi oy"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 text-ink transition hover:border-gold hover:text-gold-dark disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronLeft size={17} />
          </button>
          <button
            onClick={() => changeMonth(1)}
            disabled={!canNext}
            aria-label="Keyingi oy"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 text-ink transition hover:border-gold hover:text-gold-dark disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronRight size={17} />
          </button>
        </div>
      </div>

      <div className="mb-2 grid grid-cols-7 gap-1 text-center">
        {weekdayShort.map((day, i) => (
          <span key={i} className={cn('py-2 text-[10px] font-bold uppercase', i === 0 ? 'text-gold-dark' : 'text-muted')}>
            {day}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map((dateKey, i) => {
          if (!dateKey) return <div key={`empty-${i}`} />;
          const status = getDayAvailability(dateKey, services, workingDays, bookings, blockedSlots);
          const disabled = status !== 'available';
          const selected = value === dateKey;
          const isToday = dateKey === todayKeyStr;
          const dayNumber = Number(dateKey.split('-')[2]);

          return (
            <button
              key={dateKey}
              type="button"
              disabled={disabled}
              onClick={() => onChange(dateKey)}
              aria-label={`${dateKey}${disabled ? ' — mavjud emas' : ''}`}
              className={cn(
                'relative flex aspect-square flex-col items-center justify-center rounded-xl text-[13px] font-medium transition-all',
                selected && 'bg-ink font-bold text-ivory shadow-soft',
                !selected && status === 'available' && 'text-charcoal hover:bg-cream hover:text-gold-dark',
                disabled && 'cursor-not-allowed text-ink/25',
                status === 'full' && !selected && 'text-ink/35 line-through decoration-gold/60',
                isToday && !selected && 'ring-1 ring-inset ring-gold/70',
              )}
            >
              {dayNumber}
              {status === 'available' && !selected && (
                <span className="absolute bottom-1.5 h-1 w-1 rounded-full bg-gold" />
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-ink/5 pt-4 text-[10px] text-muted">
        <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-gold" /> Bo‘sh kun</span>
        <span className="inline-flex items-center gap-1.5"><CircleDot size={12} className="text-gold" /> Bugun</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-ink/25" /> Yopiq / band</span>
      </div>
    </div>
  );
}
