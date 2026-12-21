import { useMemo, useState } from 'react';
import {
  Search, Eye, Check, X, Trash2, Inbox, Phone, CalendarDays, Clock3, User, Sparkles,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { StatusBadge } from '@/components/ui/Badge';
import { BookingCard, BookingActions } from '@/components/admin/BookingCard';
import { Modal } from '@/components/ui/Modal';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { Button } from '@/components/ui/Button';
import { cn, formatDateLong, formatTimeLabel, todayKey } from '@/lib/utils';
import type { Booking } from '@/types';

type Filter = 'all' | 'today' | 'upcoming' | 'pending' | 'confirmed' | 'cancelled';

const filters: { key: Filter; label: string }[] = [
  { key: 'all', label: 'Hammasi' },
  { key: 'today', label: 'Bugungi' },
  { key: 'upcoming', label: 'Kelajakdagi' },
  { key: 'pending', label: 'Kutilayotgan' },
  { key: 'confirmed', label: 'Tasdiqlangan' },
  { key: 'cancelled', label: 'Bekor qilingan' },
];

export function AdminBookingsPage() {
  const {
    bookings, services, updateBookingStatus, deleteBooking, showToast,
  } = useApp();
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [viewing, setViewing] = useState<Booking | null>(null);
  const [deleting, setDeleting] = useState<Booking | null>(null);
  const today = todayKey();

  const serviceName = (id: string) => services.find((s) => s.id === id)?.title ?? 'Noma’lum';

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bookings
      .filter((b) => {
        if (filter === 'today') return b.bookingDate === today;
        if (filter === 'upcoming') return b.bookingDate > today;
        if (filter !== 'all') return b.status === filter;
        return true;
      })
      .filter((b) => !q || b.customerName.toLowerCase().includes(q) || b.customerPhone.toLowerCase().includes(q))
      .sort((a, b) => `${b.bookingDate}${b.startTime}`.localeCompare(`${a.bookingDate}${a.startTime}`));
  }, [bookings, filter, query, today]);

  const confirmBooking = (booking: Booking) => {
    updateBookingStatus(booking.id, 'confirmed');
    showToast(`${booking.customerName} yozilishi tasdiqlandi`);
  };

  const cancelBooking = (booking: Booking) => {
    updateBookingStatus(booking.id, 'cancelled');
    showToast('Yozilish bekor qilindi', 'info');
  };

  const removeBooking = () => {
    if (!deleting) return;
    deleteBooking(deleting.id);
    showToast('Yozilish o‘chirildi', 'info');
    if (viewing?.id === deleting.id) setViewing(null);
    setDeleting(null);
  };

  return (
    <div className="animate-fadeIn">
      <div className="mb-6 sm:mb-8">
        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold-dark sm:text-[10px] sm:tracking-[0.24em]">Boshqarish</p>
        <h1 className="mt-1.5 font-serif text-2xl text-ink sm:mt-2 sm:text-4xl">Yozilishlar</h1>
        <p className="mt-1 text-[11px] leading-5 text-muted sm:mt-2 sm:text-[13px]">
          Mijoz yozilishlarini ko‘rish, tasdiqlash va boshqarish.
        </p>
      </div>

      <div className="min-w-0 rounded-xl border border-ink/5 bg-white p-3.5 shadow-soft sm:rounded-2xl sm:p-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
          <div className="relative w-full lg:max-w-sm">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted sm:left-4 sm:h-[17px] sm:w-[17px]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ism yoki telefon bo‘yicha qidirish..."
              className="w-full rounded-xl border border-ink/10 bg-cream/30 py-3 pl-10 pr-3 text-[12px] outline-none transition placeholder:text-muted/70 focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/15 sm:pl-11 sm:pr-4 sm:text-[13px]"
            />
          </div>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {filters.map((item) => (
              <button
                key={item.key}
                onClick={() => setFilter(item.key)}
                className={cn(
                  'rounded-full px-3 py-2 text-[9px] font-bold uppercase tracking-wider transition-all sm:px-4 sm:text-[10px]',
                  filter === item.key ? 'bg-ink text-ivory' : 'bg-cream/60 text-charcoal hover:bg-cream',
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mobil: ixcham yozilish kartalari */}
        <div className="mt-4 space-y-2.5 sm:hidden">
          {visible.map((b) => (
            <BookingCard
              key={b.id}
              booking={b}
              serviceName={serviceName(b.serviceId)}
              actions={
                <BookingActions
                  booking={b}
                  onView={() => setViewing(b)}
                  onConfirm={() => confirmBooking(b)}
                  onCancel={() => cancelBooking(b)}
                  onDelete={() => setDeleting(b)}
                />
              }
            />
          ))}
          {visible.length === 0 && (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-cream text-gold-dark"><Inbox size={22} /></span>
              <p className="font-serif text-xl text-ink">Yozilish topilmadi</p>
              <p className="mt-2 max-w-xs text-[12px] leading-5 text-muted">Qidiruv yoki filterni o‘zgartirib ko‘ring.</p>
            </div>
          )}
        </div>

        {/* Desktop: jadval */}
        <div className="mt-6 hidden overflow-x-auto rounded-xl border border-ink/5 sm:block">
          <table className="w-full min-w-[760px] text-left">
            <thead className="bg-cream/50">
              <tr className="text-[10px] uppercase tracking-wider text-muted">
                <th className="px-5 py-4 font-semibold">Mijoz</th>
                <th className="px-5 py-4 font-semibold">Xizmat</th>
                <th className="px-5 py-4 font-semibold">Sana</th>
                <th className="px-5 py-4 font-semibold">Vaqt</th>
                <th className="px-5 py-4 font-semibold">Holat</th>
                <th className="px-5 py-4 text-right font-semibold">Amallar</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((b) => (
                <tr key={b.id} className="border-t border-ink/5 text-[12px] transition hover:bg-cream/25">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-ink">{b.customerName}</p>
                    <p className="mt-1 text-[11px] text-muted">{b.customerPhone}</p>
                  </td>
                  <td className="px-5 py-4 text-charcoal">{serviceName(b.serviceId)}</td>
                  <td className="px-5 py-4 text-charcoal">{formatDateLong(b.bookingDate)}</td>
                  <td className="px-5 py-4 text-charcoal">{formatTimeLabel(b.startTime)}</td>
                  <td className="px-5 py-4"><StatusBadge status={b.status} /></td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1.5">
                      <button onClick={() => setViewing(b)} title="Ko‘rish" aria-label="Ko‘rish" className="flex h-8 w-8 items-center justify-center rounded-lg border border-ink/10 text-charcoal transition hover:border-gold hover:text-gold-dark">
                        <Eye size={15} />
                      </button>
                      <button
                        onClick={() => confirmBooking(b)}
                        disabled={b.status === 'confirmed'}
                        title="Tasdiqlash"
                        aria-label="Tasdiqlash"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-200 text-emerald-700 transition hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        <Check size={15} />
                      </button>
                      <button
                        onClick={() => cancelBooking(b)}
                        disabled={b.status === 'cancelled'}
                        title="Bekor qilish"
                        aria-label="Bekor qilish"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-200 text-amber-700 transition hover:bg-amber-50 disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        <X size={15} />
                      </button>
                      <button onClick={() => setDeleting(b)} title="O‘chirish" aria-label="O‘chirish" className="flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 text-red-700 transition hover:bg-red-50">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {visible.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-cream text-gold-dark"><Inbox size={24} /></span>
              <p className="font-serif text-xl text-ink">Yozilish topilmadi</p>
              <p className="mt-2 max-w-xs text-[12px] leading-5 text-muted">Qidiruv yoki filterni o‘zgartirib ko‘ring.</p>
            </div>
          )}
        </div>

        <p className="mt-4 text-[11px] text-muted">Jami: {visible.length} ta yozilish ko‘rsatilmoqda</p>
      </div>

      <Modal open={viewing !== null} onClose={() => setViewing(null)}>
        {viewing && (
          <div className="p-5 sm:p-8">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-gold-dark sm:text-[10px] sm:tracking-[0.2em]">Yozilish tafsiloti</p>
                <h2 className="mt-1.5 truncate font-serif text-2xl text-ink sm:mt-2 sm:text-3xl">{viewing.customerName}</h2>
              </div>
              <StatusBadge status={viewing.status} className="shrink-0 px-2 py-1 text-[8px] sm:px-3 sm:text-[10px]" />
            </div>
            <p className="mt-2 font-mono text-[11px] text-muted">{viewing.id}</p>
            <div className="mt-5 space-y-3 rounded-xl bg-cream/60 p-4 sm:mt-7 sm:space-y-4 sm:rounded-2xl sm:p-6">
              {[
                { icon: Phone, label: 'Telefon', value: viewing.customerPhone },
                { icon: Sparkles, label: 'Xizmat', value: serviceName(viewing.serviceId) },
                { icon: CalendarDays, label: 'Sana', value: formatDateLong(viewing.bookingDate) },
                { icon: Clock3, label: 'Vaqt', value: `${formatTimeLabel(viewing.startTime)} – ${formatTimeLabel(viewing.endTime)}` },
                { icon: User, label: 'Izoh', value: viewing.notes || 'Izoh yo‘q' },
              ].map((row) => (
                <div key={row.label} className="flex items-start gap-3">
                  <row.icon size={16} className="mt-0.5 shrink-0 text-gold-dark" />
                  <span className="w-16 shrink-0 text-[9px] font-bold uppercase tracking-wider text-muted sm:w-20 sm:text-[10px]">{row.label}</span>
                  <span className="min-w-0 flex-1 break-words text-[12px] text-ink sm:text-[13px]">{row.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-col gap-2 sm:mt-7 sm:flex-row sm:flex-wrap sm:gap-3">
              <Button size="sm" variant="gold" className="w-full justify-center sm:w-auto" onClick={() => { confirmBooking(viewing); setViewing(null); }} disabled={viewing.status === 'confirmed'}>
                <Check size={14} /> Tasdiqlash
              </Button>
              <Button size="sm" variant="outline" className="w-full justify-center sm:w-auto" onClick={() => { cancelBooking(viewing); setViewing(null); }} disabled={viewing.status === 'cancelled'}>
                <X size={14} /> Bekor qilish
              </Button>
              <Button size="sm" variant="ghost" className="w-full justify-center sm:w-auto" onClick={() => setViewing(null)}>Yopish</Button>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={deleting !== null}
        title="Yozilishni o‘chirish?"
        description={`${deleting?.customerName ?? ''} ning yozilishi butunlay o‘chiriladi. Bu amalni qaytarib bo‘lmaydi.`}
        onCancel={() => setDeleting(null)}
        onConfirm={removeBooking}
      />
    </div>
  );
}
