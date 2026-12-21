import { useState } from 'react';
import { CalendarX2, Clock3, Coffee, Plus, Trash2, Info, CircleCheck } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { cn, formatDateLong, todayKey, weekdayLong } from '@/lib/utils';
import type { BlockedSlot } from '@/types';

const timeInputClass =
  'rounded-lg border border-ink/10 bg-white px-3 py-2 text-[12px] text-ink outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/15';

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={cn(
        'relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300',
        checked ? 'bg-gold' : 'bg-ink/15',
      )}
    >
      <span className={cn('absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all duration-300', checked ? 'left-[22px]' : 'left-0.5')} />
    </button>
  );
}

export function AdminSchedulePage() {
  const { workingDays, updateWorkingDay, blockedSlots, addBlockedSlot, deleteBlockedSlot, showToast } = useApp();
  const [date, setDate] = useState(todayKey());
  const [start, setStart] = useState('12:00');
  const [end, setEnd] = useState('13:00');
  const [reason, setReason] = useState('');
  const [closeDate, setCloseDate] = useState(todayKey());
  const [closeReason, setCloseReason] = useState('Kun yopilgan');
  const [deleting, setDeleting] = useState<BlockedSlot | null>(null);
  const today = todayKey();

  const addSlot = () => {
    if (date < today) return showToast('O‘tgan sana uchun vaqt band qilib bo‘lmaydi', 'error');
    if (start >= end) return showToast('Boshlanish vaqti tugash vaqtidan oldin bo‘lishi kerak', 'error');
    addBlockedSlot({ bookingDate: date, startTime: start, endTime: end, reason: reason.trim() || 'Band qilingan' });
    showToast(`${formatDateLong(date)} ${start}–${end} band qilindi`);
    setReason('');
  };

  const closeWholeDay = () => {
    if (closeDate < today) return showToast('O‘tgan sanani yopib bo‘lmaydi', 'error');
    addBlockedSlot({ bookingDate: closeDate, startTime: '00:00', endTime: '23:59', reason: closeReason.trim() || 'Kun yopilgan' });
    showToast(`${formatDateLong(closeDate)} butunlay yopildi`);
  };

  const sortedBlocked = [...blockedSlots].sort((a, b) =>
    `${a.bookingDate}${a.startTime}`.localeCompare(`${b.bookingDate}${b.startTime}`),
  );

  return (
    <div className="animate-fadeIn">
      <div className="mb-6 sm:mb-8">
        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold-dark sm:text-[10px] sm:tracking-[0.24em]">Sozlamalar</p>
        <h1 className="mt-1.5 font-serif text-2xl text-ink sm:mt-2 sm:text-4xl">Ish jadvali</h1>
        <p className="mt-1 text-[11px] leading-5 text-muted sm:mt-2 sm:text-[13px]">
          O‘zgarishlar darhol mijozning yozilish sahifasiga qo‘llaniladi.
        </p>
      </div>

      <div className="grid min-w-0 gap-4 sm:gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="min-w-0 rounded-xl border border-ink/5 bg-white p-3.5 shadow-soft sm:rounded-2xl sm:p-7">
          <div className="mb-4 flex items-center gap-2.5 sm:mb-5 sm:gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold/10 text-gold-dark sm:h-10 sm:w-10 sm:rounded-xl">
              <Clock3 size={16} className="sm:hidden" />
              <Clock3 size={19} className="hidden sm:block" />
            </span>
            <div className="min-w-0">
              <h2 className="font-serif text-xl text-ink sm:text-2xl">Ish kunlari va vaqti</h2>
              <p className="text-[11px] text-muted sm:text-[12px]">Haftaning kunlari uchun jadval</p>
            </div>
          </div>

          <div className="space-y-2">
            {workingDays.map((day) => (
              <div
                key={day.weekday}
                className={cn(
                  'flex min-w-0 flex-col gap-3 rounded-lg border p-3 transition sm:flex-row sm:items-center sm:gap-4 sm:rounded-xl sm:p-4',
                  day.isWorking ? 'border-ink/5 bg-white' : 'border-dashed border-ink/10 bg-cream/30',
                )}
              >
                <div className="flex min-w-0 items-center gap-2.5 sm:min-w-[150px] sm:gap-3">
                  <Toggle
                    checked={day.isWorking}
                    label={`${weekdayLong[day.weekday]} ish kuni`}
                    onChange={() => updateWorkingDay(day.weekday, { isWorking: !day.isWorking })}
                  />
                  <span className={cn('truncate text-[12px] font-semibold sm:text-[13px]', day.isWorking ? 'text-ink' : 'text-muted')}>
                    {weekdayLong[day.weekday]}
                  </span>
                </div>

                <div className={cn('grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3', !day.isWorking && 'opacity-40')}>
                  <label className="flex flex-col items-start gap-1 text-[9px] uppercase tracking-wider text-muted sm:flex-row sm:items-center sm:gap-2 sm:text-[10px]">
                    Boshlanish
                    <input
                      type="time"
                      disabled={!day.isWorking}
                      value={day.openingTime}
                      onChange={(e) => updateWorkingDay(day.weekday, { openingTime: e.target.value })}
                      className={cn(timeInputClass, 'w-full min-w-0 py-2 sm:w-auto')}
                    />
                  </label>
                  <label className="flex flex-col items-start gap-1 text-[9px] uppercase tracking-wider text-muted sm:flex-row sm:items-center sm:gap-2 sm:text-[10px]">
                    Tugash
                    <input
                      type="time"
                      disabled={!day.isWorking}
                      value={day.closingTime}
                      onChange={(e) => updateWorkingDay(day.weekday, { closingTime: e.target.value })}
                      className={cn(timeInputClass, 'w-full min-w-0 py-2 sm:w-auto')}
                    />
                  </label>
                </div>

                <div className={cn('grid grid-cols-[16px_1fr_auto_1fr] items-center gap-1.5 sm:ml-auto sm:flex sm:flex-wrap sm:gap-3', !day.isWorking && 'opacity-40')}>
                  <Coffee size={14} className="text-gold-dark sm:h-4 sm:w-4" />
                  <input
                    type="time"
                    disabled={!day.isWorking}
                    value={day.breakStart ?? ''}
                    aria-label="Tanaffus boshlanishi"
                    onChange={(e) => updateWorkingDay(day.weekday, { breakStart: e.target.value || null })}
                    className={cn(timeInputClass, 'w-full min-w-0 py-2 sm:w-auto')}
                  />
                  <span className="text-muted">–</span>
                  <input
                    type="time"
                    disabled={!day.isWorking}
                    value={day.breakEnd ?? ''}
                    aria-label="Tanaffus tugashi"
                    onChange={(e) => updateWorkingDay(day.weekday, { breakEnd: e.target.value || null })}
                    className={cn(timeInputClass, 'w-full min-w-0 py-2 sm:w-auto')}
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="mt-4 flex items-start gap-2 rounded-lg bg-cream/60 p-3 text-[10px] leading-4 text-muted sm:mt-5 sm:rounded-xl sm:p-4 sm:text-[11px] sm:leading-5">
            <Info size={14} className="mt-0.5 shrink-0 text-gold-dark sm:h-4 sm:w-4" />
            Bo‘sh qoldirilgan vaqt chegaralari cheksiz deb hisoblanadi. Vaqtlar 30 daqiqali qadamlar bilan taklif qilinadi.
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6">
          <div className="rounded-xl border border-ink/5 bg-white p-3.5 shadow-soft sm:rounded-2xl sm:p-7">
            <div className="mb-4 flex items-center gap-2.5 sm:mb-5 sm:gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold/10 text-gold-dark sm:h-10 sm:w-10 sm:rounded-xl">
                <CalendarX2 size={16} className="sm:hidden" />
                <CalendarX2 size={19} className="hidden sm:block" />
              </span>
              <div className="min-w-0">
                <h2 className="font-serif text-xl text-ink sm:text-2xl">Vaqtni band qilish</h2>
                <p className="text-[11px] text-muted sm:text-[12px]">Muayyan vaqtni yopish</p>
              </div>
            </div>
            <div className="space-y-3 sm:space-y-4">
              <label className="block text-[9px] font-bold uppercase tracking-wider text-muted sm:text-[10px]">
                Sana
                <input type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className={cn(timeInputClass, 'mt-2 w-full py-2.5')} />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block text-[9px] font-bold uppercase tracking-wider text-muted sm:text-[10px]">
                  Boshlanish
                  <input type="time" value={start} onChange={(e) => setStart(e.target.value)} className={cn(timeInputClass, 'mt-2 w-full py-2.5')} />
                </label>
                <label className="block text-[9px] font-bold uppercase tracking-wider text-muted sm:text-[10px]">
                  Tugash
                  <input type="time" value={end} onChange={(e) => setEnd(e.target.value)} className={cn(timeInputClass, 'mt-2 w-full py-2.5')} />
                </label>
              </div>
              <label className="block text-[9px] font-bold uppercase tracking-wider text-muted sm:text-[10px]">
                Sabab
                <input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Masalan, yig‘ilish" className={cn(timeInputClass, 'mt-2 w-full py-2.5')} />
              </label>
              <button
                onClick={addSlot}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-ivory transition hover:bg-gold"
              >
                <Plus size={15} /> Vaqtni band qilish
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-ink/5 bg-white p-3.5 shadow-soft sm:rounded-2xl sm:p-7">
            <h2 className="font-serif text-xl text-ink sm:text-2xl">Kunni yopish</h2>
            <p className="mt-1 text-[11px] text-muted sm:text-[12px]">Butun kun yozilishlarga yopiladi.</p>
            <div className="mt-4 space-y-3 sm:mt-5 sm:space-y-4">
              <label className="block text-[9px] font-bold uppercase tracking-wider text-muted sm:text-[10px]">
                Sana
                <input type="date" min={today} value={closeDate} onChange={(e) => setCloseDate(e.target.value)} className={cn(timeInputClass, 'mt-2 w-full py-2.5')} />
              </label>
              <label className="block text-[9px] font-bold uppercase tracking-wider text-muted sm:text-[10px]">
                Sabab
                <input value={closeReason} onChange={(e) => setCloseReason(e.target.value)} className={cn(timeInputClass, 'mt-2 w-full py-2.5')} />
              </label>
              <button
                onClick={closeWholeDay}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold text-[11px] font-bold uppercase tracking-wider text-gold-dark px-5 py-3 transition hover:bg-gold hover:text-white"
              >
                <CalendarX2 size={15} /> Kunni yopish
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-ink/5 bg-white p-3.5 shadow-soft sm:mt-6 sm:rounded-2xl sm:p-7">
        <div className="mb-4 flex items-center justify-between gap-2 sm:mb-5">
          <div className="min-w-0">
            <h2 className="font-serif text-xl leading-tight text-ink sm:text-2xl">Band va yopilgan vaqtlar</h2>
            <p className="mt-1 text-[11px] text-muted sm:text-[12px]">Mijozga bu vaqtlar bo‘sh ko‘rinmaydi.</p>
          </div>
          <span className="shrink-0 rounded-full bg-cream px-2.5 py-1.5 text-[9px] font-bold text-gold-dark sm:px-3 sm:text-[10px]">{sortedBlocked.length} ta</span>
        </div>

        {sortedBlocked.length === 0 ? (
          <div className="flex flex-col items-center py-10 text-center">
            <CircleCheck size={28} className="mb-3 text-emerald-500" />
            <p className="text-[13px] text-muted">Hali band qilingan vaqt yo‘q.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {sortedBlocked.map((slot) => (
              <div key={slot.id} className="flex min-w-0 flex-col gap-2 rounded-lg border border-ink/5 bg-cream/25 p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:rounded-xl sm:p-4">
                <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream text-gold-dark sm:h-9 sm:w-9"><CalendarX2 size={15} className="sm:h-4 sm:w-4" /></span>
                  <div className="min-w-0">
                    <p className="truncate text-[12px] font-semibold text-ink sm:text-[13px]">{formatDateLong(slot.bookingDate)} · {slot.startTime} – {slot.endTime}</p>
                    <p className="mt-0.5 truncate text-[10px] text-muted sm:text-[11px]">{slot.reason}</p>
                  </div>
                </div>
                <button
                  onClick={() => setDeleting(slot)}
                  aria-label="Bandlikni o‘chirish"
                  className="flex h-9 w-9 items-center justify-center self-end rounded-lg border border-red-200 text-red-700 transition hover:bg-red-50 sm:self-auto"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <ConfirmDialog
        open={deleting !== null}
        title="Bandlikni o‘chirish?"
        description="Bu vaqt yana mijozlarga bo‘sh ko‘rinadi."
        confirmLabel="O‘chirish"
        onCancel={() => setDeleting(null)}
        onConfirm={() => {
          if (deleting) {
            deleteBlockedSlot(deleting.id);
            showToast('Bandlik o‘chirildi', 'info');
          }
          setDeleting(null);
        }}
      />
    </div>
  );
}
