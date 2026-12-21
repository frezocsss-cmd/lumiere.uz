import type { BlockedSlot, Booking, Service, WorkingDay } from '@/types';
import { fromDateKey, toDateKey, todayKey } from './utils';

export const timeToMinutes = (time: string) => {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
};

export const minutesToTime = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

export const getWorkingDay = (dateKey: string, days: WorkingDay[]) =>
  days.find((d) => d.weekday === fromDateKey(dateKey).getDay());

export const isDateWorking = (dateKey: string, days: WorkingDay[]) =>
  Boolean(getWorkingDay(dateKey, days)?.isWorking);

export const isPastDate = (dateKey: string) => dateKey < todayKey();

const overlaps = (aStart: number, aEnd: number, bStart: number, bEnd: number) =>
  aStart < bEnd && bStart < aEnd;

export interface TimeSlot {
  time: string;
  endTime: string;
}

/** Berilgan sana va xizmat uchun mavjud bo'lgan vaqtlar ro'yxati. */
export const generateTimeSlots = (
  dateKey: string,
  service: Service,
  workingDays: WorkingDay[],
  bookings: Booking[],
  blockedSlots: BlockedSlot[],
): TimeSlot[] => {
  const day = getWorkingDay(dateKey, workingDays);
  if (!day?.isWorking) return [];

  const duration = service.durationMinutes;
  const start = timeToMinutes(day.openingTime);
  const end = timeToMinutes(day.closingTime);
  const breakStart = day.breakStart ? timeToMinutes(day.breakStart) : null;
  const breakEnd = day.breakEnd ? timeToMinutes(day.breakEnd) : null;

  const busy: { start: number; end: number }[] = [];

  blockedSlots
    .filter((slot) => slot.bookingDate === dateKey)
    .forEach((slot) => busy.push({ start: timeToMinutes(slot.startTime), end: timeToMinutes(slot.endTime) }));

  bookings
    .filter((b) => b.bookingDate === dateKey && b.status !== 'cancelled')
    .forEach((b) => busy.push({ start: timeToMinutes(b.startTime), end: timeToMinutes(b.endTime) }));

  const slots: TimeSlot[] = [];
  const step = 30;
  for (let t = start; t + duration <= end; t += step) {
    const slotEnd = t + duration;
    if (breakStart !== null && breakEnd !== null && overlaps(t, slotEnd, breakStart, breakEnd)) continue;
    if (busy.some((b) => overlaps(t, slotEnd, b.start, b.end))) continue;
    slots.push({ time: minutesToTime(t), endTime: minutesToTime(slotEnd) });
  }
  return slots;
};

export const isSlotAvailable = (
  dateKey: string,
  time: string,
  service: Service,
  workingDays: WorkingDay[],
  bookings: Booking[],
  blockedSlots: BlockedSlot[],
) => generateTimeSlots(dateKey, service, workingDays, bookings, blockedSlots).some((s) => s.time === time);

/** Kalendardagi kun holati: yopiq / band / mavjud. */
export const getDayAvailability = (
  dateKey: string,
  services: Service[],
  workingDays: WorkingDay[],
  bookings: Booking[],
  blockedSlots: BlockedSlot[],
): 'closed' | 'full' | 'available' => {
  if (isPastDate(dateKey) || !isDateWorking(dateKey, workingDays)) return 'closed';
  const shortest = [...services].sort((a, b) => a.durationMinutes - b.durationMinutes)[0];
  if (!shortest) return 'closed';
  const slots = generateTimeSlots(dateKey, shortest, workingDays, bookings, blockedSlots);
  return slots.length === 0 ? 'full' : 'available';
};

/** Kalendar oyi uchun kunlarni yaratadi (boshlanishidan oldingi bo'sh kataklar bilan). */
export const buildMonthGrid = (year: number, month: number) => {
  const first = new Date(year, month, 1, 12);
  const offset = first.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (string | null)[] = Array.from({ length: offset }, () => null);
  for (let d = 1; d <= daysInMonth; d += 1) {
    cells.push(toDateKey(new Date(year, month, d, 12)));
  }
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
};
