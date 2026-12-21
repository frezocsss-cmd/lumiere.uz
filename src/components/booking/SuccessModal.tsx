import { Check, CalendarDays, Clock3, User, Phone, Sparkles, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Booking, Service } from '@/types';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/Badge';
import { formatDateLong, formatTimeLabel } from '@/lib/utils';

export function SuccessModal({
  booking,
  service,
  onClose,
  onNew,
}: {
  booking: Booking | null;
  service: Service | null;
  onClose: () => void;
  onNew: () => void;
}) {
  const navigate = useNavigate();
  if (!booking || !service) return null;

  const rows = [
    { icon: Sparkles, label: 'Xizmat', value: service.title },
    { icon: CalendarDays, label: 'Sana', value: formatDateLong(booking.bookingDate) },
    { icon: Clock3, label: 'Vaqt', value: `${formatTimeLabel(booking.startTime)} – ${formatTimeLabel(booking.endTime)}` },
    { icon: User, label: 'Mijoz', value: booking.customerName },
    { icon: Phone, label: 'Telefon', value: booking.customerPhone },
  ];

  return (
    <Modal open onClose={onClose} className="max-w-lg overflow-hidden" hideClose>
      <div className="relative bg-gradient-to-b from-cream to-ivory px-6 pb-7 pt-9 text-center sm:px-10">
        <div className="relative mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lux animate-scaleIn">
          <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/30" />
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <path
              d="M11 20.5l6 6L29 14"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="48"
              className="animate-drawCheck"
            />
          </svg>
        </div>
        <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-gold-dark">Muvaffaqiyatli</p>
        <h3 className="mt-2 font-serif text-3xl leading-tight text-ink">Yozilishingiz qabul qilindi</h3>
        <p className="mx-auto mt-3 max-w-sm text-[13px] leading-6 text-muted">
          Admin tomonidan tasdiqlanishi mumkin. Booking raqamingizni saqlab qo‘ying.
        </p>

        <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white px-4 py-2">
          <span className="text-[10px] uppercase tracking-wider text-muted">Booking ID</span>
          <span className="font-mono text-sm font-bold tracking-wider text-ink">{booking.id}</span>
        </div>
        <div className="mt-3"><StatusBadge status={booking.status} /></div>
      </div>

      <div className="border-t border-ink/5 bg-white px-6 py-6 sm:px-10">
        <div className="space-y-3">
          {rows.map((row) => (
            <div key={row.label} className="flex items-center gap-3">
              <row.icon size={16} className="shrink-0 text-gold-dark" />
              <span className="w-20 shrink-0 text-[11px] uppercase tracking-wider text-muted">{row.label}</span>
              <span className="flex-1 text-[13px] font-medium text-ink">{row.value}</span>
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Button variant="outline" className="flex-1" onClick={onClose}>
            Bosh sahifaga
          </Button>
          <Button className="flex-1" onClick={onNew}>
            Yana yozilish <ArrowRight size={15} />
          </Button>
        </div>
        <button
          onClick={() => navigate('/admin/login')}
          className="mt-4 block w-full text-center text-[10px] uppercase tracking-[0.18em] text-muted hover:text-gold-dark"
        >
          Demo admin panelga o‘tish
        </button>
      </div>
    </Modal>
  );
}
