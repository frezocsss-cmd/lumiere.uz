export const cn = (...classes: (string | false | null | undefined)[]) =>
  classes.filter(Boolean).join(' ');

export const formatPrice = (value: number) =>
  `${value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} so‘m`;

export const monthNames = [
  'Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun',
  'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr',
];

export const weekdayShort = ['Ya', 'Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh'];
export const weekdayLong = [
  'Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba',
];

export const toDateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate(),
  ).padStart(2, '0')}`;

export const fromDateKey = (key: string) => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d, 12, 0, 0, 0);
};

export const todayKey = () => toDateKey(new Date());

export const addDays = (date: Date, days: number) => {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
};

export const formatDateLong = (key: string) => {
  const d = fromDateKey(key);
  return `${d.getDate()} ${monthNames[d.getMonth()]} ${d.getFullYear()}`;
};

export const formatDateWithWeekday = (key: string) => {
  const d = fromDateKey(key);
  return `${weekdayLong[d.getDay()]}, ${d.getDate()} ${monthNames[d.getMonth()]}`;
};

export const formatTimeLabel = (value: string) => {
  const [h, m] = value.split(':').map(Number);
  const suffix = h < 12 ? 'AM' : 'PM';
  const hour = h % 12 || 12;
  return `${String(hour).padStart(2, '0')}:${String(m).padStart(2, '0')} ${suffix}`;
};

/** +998 (XX) XXX-XX-XX maskasi. Faqat raqamlarni qabul qiladi. */
export const formatPhone = (input: string) => {
  const digits = input.replace(/\D/g, '').replace(/^998/, '').slice(0, 9);
  if (!digits) return '+998 (';
  let out = '+998 (';
  if (digits.length >= 2) out += `${digits.slice(0, 2)}) `;
  else out += digits;
  if (digits.length > 2) out += digits.slice(2, 5);
  if (digits.length > 5) out += `-${digits.slice(5, 7)}`;
  if (digits.length > 7) out += `-${digits.slice(7, 9)}`;
  return out;
};

export const phoneIsComplete = (value: string) =>
  /^\+998 \(\d{2}\) \d{3}-\d{2}-\d{2}$/.test(value);

export const makeBookingId = () =>
  `LM-${Math.floor(100000 + Math.random() * 900000)}`;

export const getInitials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('');
