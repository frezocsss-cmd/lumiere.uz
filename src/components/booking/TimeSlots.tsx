import { Clock3, Coffee, Info } from 'lucide-react';
import type { BlockedSlot, Booking, Service, WorkingDay } from '@/types';
import { generateTimeSlots } from '@/lib/booking';
import { cn, formatTimeLabel } from '@/lib/utils';
import { Skeleton } from '@/components/ui/Skeleton';

interface Props {
  dateKey: string | null;
  service: Service | null;
  workingDays: WorkingDay[];
  bookings: Booking[];
  blockedSlots: BlockedSlot[];
  value: string | null;
  onChange: (time: string) => void;
  loading: boolean;
}

export function TimeSlots({ dateKey, service, workingDays, bookings, blockedSlots, value, onChange, loading }: Props) {
  if (!dateKey || !service) {
    return (
      <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-ink/10 bg-white/50 p-8 text-center">
        <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-cream text-gold-dark">
          <Clock3 size={24} />
        </span>
        <p className="font-serif text-xl text-ink">Avval sanani tanlang</p>
        <p className="mt-2 max-w-[240px] text-[13px] leading-6 text-muted">
          Sana tanlanganingizdan keyin bo‘sh vaqtlar bu yerda ko‘rsatiladi.
        </p>
      </div>
    );
  }

  const day = workingDays.find((d) => d.weekday === new Date(`${dateKey}T12:00:00`).getDay());
  const slots = generateTimeSlots(dateKey, service, workingDays, bookings, blockedSlots);

  return (
    <div className="rounded-2xl border border-ink/5 bg-white p-5 shadow-soft sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-dark">Bo‘sh vaqtlar</p>
          <p className="mt-1 text-[12px] text-muted">
            {day?.openingTime} – {day?.closingTime} · {service.durationMinutes} daqiqa
          </p>
        </div>
        {!loading && slots.length > 0 && (
          <span className="rounded-full bg-gold/10 px-3 py-1 text-[10px] font-bold text-gold-dark">
            {slots.length} ta vaqt
          </span>
        )}
      </div>

      {loading ? (
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-11" />)}
        </div>
      ) : slots.length === 0 ? (
        <div className="flex min-h-[220px] flex-col items-center justify-center rounded-xl bg-cream/60 p-6 text-center">
          <Info size={26} className="mb-3 text-gold-dark" />
          <p className="font-serif text-xl text-ink">Bu kunda bo‘sh vaqt yo‘q</p>
          <p className="mt-2 max-w-[260px] text-[13px] leading-6 text-muted">
            Boshqa sana yoki xizmatni tanlab ko‘ring.
          </p>
        </div>
      ) : (
        <div className="grid max-h-[280px] grid-cols-3 gap-2 overflow-y-auto pr-1 sm:grid-cols-4">
          {slots.map((slot) => (
            <button
              key={slot.time}
              onClick={() => onChange(slot.time)}
              className={cn(
                'rounded-xl border py-2.5 text-[12px] font-semibold transition-all',
                value === slot.time
                  ? 'border-ink bg-ink text-ivory shadow-soft'
                  : 'border-ink/10 text-charcoal hover:border-gold hover:bg-cream/50 hover:text-gold-dark',
              )}
            >
              {formatTimeLabel(slot.time)}
            </button>
          ))}
        </div>
      )}

      {day?.breakStart && day.breakEnd && (
        <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-cream px-3 py-2 text-[11px] text-muted">
          <Coffee size={13} className="text-gold-dark" /> Tanaffus: {day.breakStart} – {day.breakEnd}
        </p>
      )}
    </div>
  );
}
