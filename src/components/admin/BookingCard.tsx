import type { ReactNode } from 'react';
import { Phone, CalendarDays, Clock3, Eye, Check, X, Trash2 } from 'lucide-react';
import type { Booking } from '@/types';
import { cn, formatDateLong, formatTimeLabel } from '@/lib/utils';
import { StatusBadge } from '@/components/ui/Badge';

interface CardProps {
  booking: Booking;
  serviceName: string;
  actions?: ReactNode;
}

/** Mobil ekranlar uchun ixcham yozilish kartasi. */
export function BookingCard({ booking, serviceName, actions }: CardProps) {
  return (
    <article className="rounded-xl border border-ink/5 bg-white p-3.5 shadow-soft">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate font-serif text-[17px] leading-tight text-ink">{booking.customerName}</p>
          <p className="mt-0.5 truncate text-[11px] text-gold-dark">{serviceName}</p>
        </div>
        <StatusBadge status={booking.status} className="shrink-0 px-2 py-1 text-[8px]" />
      </div>

      <div className="mt-3 space-y-2 border-t border-ink/5 pt-3 text-[11px] text-charcoal">
        <div className="flex items-center gap-2">
          <Phone size={13} className="shrink-0 text-gold-dark" />
          <span className="truncate">{booking.customerPhone}</span>
        </div>
        <div className="flex items-center gap-2">
          <CalendarDays size={13} className="shrink-0 text-gold-dark" />
          <span className="truncate">{formatDateLong(booking.bookingDate)}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock3 size={13} className="shrink-0 text-gold-dark" />
          <span>{formatTimeLabel(booking.startTime)} – {formatTimeLabel(booking.endTime)}</span>
        </div>
      </div>

      {actions}
    </article>
  );
}

interface ActionsProps {
  booking: Booking;
  onView: () => void;
  onConfirm: () => void;
  onCancel: () => void;
  onDelete: () => void;
}

const actionClass =
  'flex items-center justify-center gap-1 rounded-lg border px-1.5 py-2.5 text-[9px] font-bold uppercase tracking-wider transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-35';

/** Karta ichidagi teginishga qulay amallar. */
export function BookingActions({ booking, onView, onConfirm, onCancel, onDelete }: ActionsProps) {
  return (
    <div className="mt-3 grid grid-cols-3 gap-1.5 border-t border-ink/5 pt-3">
      <button onClick={onView} className={cn(actionClass, 'border-ink/10 bg-white text-charcoal hover:border-gold hover:text-gold-dark')}>
        <Eye size={13} /> Ko‘rish
      </button>
      <button
        onClick={onConfirm}
        disabled={booking.status === 'confirmed'}
        className={cn(actionClass, 'border-emerald-200 text-emerald-700 hover:bg-emerald-50')}
      >
        <Check size={13} /> Tasdiqlash
      </button>
      <button
        onClick={onCancel}
        disabled={booking.status === 'cancelled'}
        className={cn(actionClass, 'border-amber-200 text-amber-700 hover:bg-amber-50')}
      >
        <X size={13} /> Bekor
      </button>
      <button
        onClick={onDelete}
        className={cn(actionClass, 'col-span-3 border-red-200 text-red-700 hover:bg-red-50')}
      >
        <Trash2 size={13} /> O‘chirish
      </button>
    </div>
  );
}
