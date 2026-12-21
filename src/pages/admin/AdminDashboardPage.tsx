import { Link } from 'react-router-dom';
import {
  CalendarCheck2, ClipboardList, BadgeCheck, Clock3, ArrowUpRight,
  Users, TrendingUp, CalendarDays,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { StatusBadge } from '@/components/ui/Badge';
import { BookingCard } from '@/components/admin/BookingCard';
import { formatDateLong, formatTimeLabel, todayKey, addDays, toDateKey } from '@/lib/utils';
import { cn } from '@/lib/utils';

export function AdminDashboardPage() {
  const { bookings, services } = useApp();
  const today = todayKey();

  const stats = [
    { label: 'Bugungi yozilishlar', value: bookings.filter((b) => b.bookingDate === today).length, icon: CalendarCheck2, tone: 'bg-gold/10 text-gold-dark' },
    { label: 'Jami yozilishlar', value: bookings.length, icon: ClipboardList, tone: 'bg-ink/5 text-ink' },
    { label: 'Tasdiqlangan', value: bookings.filter((b) => b.status === 'confirmed').length, icon: BadgeCheck, tone: 'bg-emerald-50 text-emerald-700' },
    { label: 'Kutilayotgan', value: bookings.filter((b) => b.status === 'pending').length, icon: Clock3, tone: 'bg-amber-50 text-amber-700' },
  ];

  const week = Array.from({ length: 7 }, (_, i) => {
    const key = toDateKey(addDays(new Date(), i - 6));
    return { key, count: bookings.filter((b) => b.bookingDate === key && b.status !== 'cancelled').length };
  });
  const max = Math.max(...week.map((d) => d.count), 1);

  const recent = [...bookings]
    .sort((a, b) => `${b.bookingDate}${b.startTime}`.localeCompare(`${a.bookingDate}${a.startTime}`))
    .slice(0, 5);

  const serviceName = (id: string) => services.find((s) => s.id === id)?.title ?? 'Noma’lum';

  return (
    <div className="animate-fadeIn">
      <div className="mb-6 flex flex-col justify-between gap-3 sm:mb-8 sm:flex-row sm:items-end">
        <div className="min-w-0">
          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold-dark sm:text-[10px] sm:tracking-[0.24em]">Umumiy ko‘rinish</p>
          <h1 className="mt-1.5 font-serif text-2xl text-ink sm:mt-2 sm:text-4xl">Dashboard</h1>
          <p className="mt-1 text-[11px] leading-5 text-muted sm:mt-2 sm:text-[13px]">Yozilishlar va jadval holati bir qarashda.</p>
        </div>
        <Link
          to="/admin/bookings"
          className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-ink px-4 py-2.5 text-[9px] font-bold uppercase tracking-wider text-ivory transition hover:bg-gold sm:px-5 sm:py-3 sm:text-[11px] sm:self-auto"
        >
          Yozilishlarni boshqarish <ArrowUpRight size={13} className="sm:h-3.5 sm:w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:gap-4 xl:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="min-w-0 rounded-xl border border-ink/5 bg-white p-3.5 shadow-soft transition hover:-translate-y-1 hover:shadow-card sm:rounded-2xl sm:p-6">
            <div className="flex items-start justify-between">
              <span className={cn('flex h-9 w-9 items-center justify-center rounded-lg sm:h-11 sm:w-11 sm:rounded-xl', stat.tone)}>
                <stat.icon size={16} className="sm:hidden" />
                <stat.icon size={20} className="hidden sm:block" />
              </span>
              <TrendingUp size={13} className="text-ink/20 sm:h-4 sm:w-4" />
            </div>
            <p className="mt-3 font-serif text-2xl text-ink sm:mt-5 sm:text-4xl">{stat.value}</p>
            <p className="mt-0.5 text-[9px] font-semibold uppercase leading-tight tracking-wider text-muted sm:mt-1 sm:text-[11px]">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 grid min-w-0 gap-4 sm:mt-6 sm:gap-6 xl:grid-cols-[1.4fr_1fr]">
        <div className="min-w-0 rounded-xl border border-ink/5 bg-white p-4 shadow-soft sm:rounded-2xl sm:p-8">
          <div className="mb-4 flex items-center justify-between gap-2 sm:mb-6">
            <div className="min-w-0">
              <h2 className="font-serif text-xl text-ink sm:text-2xl">So‘nggi yozilishlar</h2>
              <p className="mt-1 text-[11px] text-muted sm:text-[12px]">Eng so‘nggi 5 ta yozilish</p>
            </div>
            <Link to="/admin/bookings" className="shrink-0 text-[9px] font-bold uppercase tracking-wider text-gold-dark hover:text-ink sm:text-[10px]">
              Hammasini ko‘rish
            </Link>
          </div>

          {/* Mobil: ixcham kartalar */}
          <div className="space-y-2.5 sm:hidden">
            {recent.map((b) => (
              <BookingCard key={b.id} booking={b} serviceName={serviceName(b.serviceId)} />
            ))}
            {recent.length === 0 && (
              <p className="py-8 text-center text-[13px] text-muted">Hali yozilish yo‘q.</p>
            )}
          </div>

          {/* Desktop: jadval */}
          <div className="hidden overflow-x-auto sm:block">
            <table className="w-full min-w-[560px] text-left">
              <thead>
                <tr className="border-b border-ink/5 text-[10px] uppercase tracking-wider text-muted">
                  <th className="pb-3 font-semibold">Mijoz</th>
                  <th className="pb-3 font-semibold">Xizmat</th>
                  <th className="pb-3 font-semibold">Sana</th>
                  <th className="pb-3 font-semibold">Vaqt</th>
                  <th className="pb-3 font-semibold">Holat</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((b) => (
                  <tr key={b.id} className="border-b border-ink/5 text-[12px] last:border-0">
                    <td className="py-3.5 font-semibold text-ink">{b.customerName}</td>
                    <td className="py-3.5 text-charcoal">{serviceName(b.serviceId)}</td>
                    <td className="py-3.5 text-muted">{formatDateLong(b.bookingDate)}</td>
                    <td className="py-3.5 text-muted">{formatTimeLabel(b.startTime)}</td>
                    <td className="py-3.5"><StatusBadge status={b.status} /></td>
                  </tr>
                ))}
                {recent.length === 0 && (
                  <tr><td colSpan={5} className="py-10 text-center text-sm text-muted">Hali yozilish yo‘q.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="min-w-0 rounded-xl border border-ink/5 bg-white p-4 shadow-soft sm:rounded-2xl sm:p-8">
          <div className="mb-4 flex items-center gap-2.5 sm:mb-6 sm:gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold/10 text-gold-dark sm:h-10 sm:w-10 sm:rounded-xl">
              <CalendarDays size={16} className="sm:hidden" />
              <CalendarDays size={19} className="hidden sm:block" />
            </span>
            <div className="min-w-0">
              <h2 className="font-serif text-xl text-ink sm:text-2xl">Haftalik dinamika</h2>
              <p className="text-[11px] text-muted sm:text-[12px]">Oxirgi 7 kun</p>
            </div>
          </div>
          <div className="flex h-40 items-end justify-between gap-1.5 sm:h-48 sm:gap-2">
            {week.map((day) => (
              <div key={day.key} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-[10px] font-bold text-charcoal">{day.count}</span>
                <div
                  className={cn('w-full max-w-9 rounded-t-lg transition-all duration-500', day.key === today ? 'bg-gold' : 'bg-cream')}
                  style={{ height: `${Math.max((day.count / max) * 100, 6)}%` }}
                />
                <span className="text-[9px] uppercase text-muted">{day.key.slice(8)}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-ink/5 pt-4 text-center sm:mt-6 sm:gap-3 sm:pt-5">
            <div>
              <p className="font-serif text-2xl text-ink">{bookings.filter((b) => b.status !== 'cancelled').length}</p>
              <p className="text-[10px] uppercase tracking-wider text-muted">Faol yozilish</p>
            </div>
            <div>
              <p className="font-serif text-2xl text-ink">{bookings.filter((b) => b.status === 'cancelled').length}</p>
              <p className="text-[10px] uppercase tracking-wider text-muted">Bekor qilingan</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-col items-start justify-between gap-3 rounded-xl bg-ink p-4 text-ivory sm:mt-6 sm:flex-row sm:items-center sm:rounded-2xl sm:p-8">
        <div className="flex items-center gap-3 sm:gap-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-light sm:h-12 sm:w-12">
            <Users size={18} className="sm:hidden" />
            <Users size={22} className="hidden sm:block" />
          </span>
          <div className="min-w-0">
            <p className="font-serif text-lg sm:text-xl">Jadvalni sozlang</p>
            <p className="mt-1 text-[11px] leading-4 text-ivory/50 sm:text-[12px]">Ish kunlari, tanaffus va band qilingan vaqtlar.</p>
          </div>
        </div>
        <Link to="/admin/schedule" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-white transition hover:bg-gold-dark sm:w-auto sm:px-5 sm:text-[11px]">
          Jadvalga o‘tish <ArrowUpRight size={14} />
        </Link>
      </div>
    </div>
  );
}
