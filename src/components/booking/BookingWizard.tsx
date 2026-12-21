import { useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  ArrowLeft, ArrowRight, Check, Sparkles, CalendarDays, Clock3, User, Phone,
  ShieldCheck, Info, RotateCcw,
} from 'lucide-react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { isSlotAvailable } from '@/lib/booking';
import {
  cn, formatDateWithWeekday, formatPrice, formatTimeLabel, formatPhone,
  phoneIsComplete,
} from '@/lib/utils';
import type { Booking } from '@/types';
import { Button } from '@/components/ui/Button';
import { SmartImage } from '@/components/ui/SmartImage';
import { SuccessModal } from './SuccessModal';
import { Calendar } from './Calendar';
import { TimeSlots } from './TimeSlots';

const schema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, 'Ism kamida 2 ta belgidan iborat bo‘lishi kerak')
    .max(60, 'Ism juda uzun'),
  customerPhone: z.string().refine(phoneIsComplete, 'Telefon raqamni to‘liq kiriting'),
  notes: z.string().max(300, 'Izoh 300 belgidan oshmasin').optional(),
});

type FormValues = z.infer<typeof schema>;

const steps = ['Xizmat', 'Sana va vaqt', 'Ma’lumotlar', 'Tasdiqlash'];
const inputClass =
  'w-full rounded-xl border border-ink/10 bg-white px-4 py-3.5 text-sm text-ink outline-none transition placeholder:text-muted/60 focus:border-gold focus:ring-2 focus:ring-gold/15';

export function BookingWizard() {
  const { services, workingDays, bookings, blockedSlots, addBooking, showToast } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [step, setStep] = useState(() => (searchParams.get('service') ? 1 : 0));
  const [serviceId, setServiceId] = useState<string | null>(() => searchParams.get('service'));
  const [dateKey, setDateKey] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<Booking | null>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  const {
    register,
    control,
    handleSubmit,
    getValues,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { customerName: '', customerPhone: '', notes: '' },
  });

  const service = services.find((s) => s.id === serviceId) ?? null;

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [step]);

  useEffect(() => {
    if (!dateKey || !service) return;
    setLoading(true);
    const timer = window.setTimeout(() => setLoading(false), 280);
    return () => window.clearTimeout(timer);
  }, [dateKey, service]);

  const goTo = (target: number) => {
    if (target < step) setStep(target);
  };

  const nextFromDetails = handleSubmit(() => setStep(3));

  const handleNext = () => {
    if (step === 0 && !service) {
      showToast('Iltimos, xizmatni tanlang', 'error');
      return;
    }
    if (step === 1 && (!dateKey || !time)) {
      showToast('Sana va vaqtni tanlang', 'error');
      return;
    }
    if (step === 2) {
      nextFromDetails();
      return;
    }
    if (step < 3) setStep(step + 1);
  };

  const confirm = () => {
    if (!service || !dateKey || !time) return;
    const available = isSlotAvailable(
      dateKey, time, service, workingDays, bookings, blockedSlots,
    );
    if (!available) {
      showToast('Bu vaqt endi band. Boshqa vaqtni tanlang.', 'error');
      setTime(null);
      setStep(1);
      return;
    }
    const values = getValues();
    const booking = addBooking({
      customerName: values.customerName,
      customerPhone: values.customerPhone,
      service,
      bookingDate: dateKey,
      startTime: time,
      endTime: undefined,
      notes: values.notes,
    });
    setSuccess(booking);
    showToast('Yozilish muvaffaqiyatli yaratildi');
  };

  const resetWizard = () => {
    setSuccess(null);
    setStep(0);
    setServiceId(null);
    setDateKey(null);
    setTime(null);
    reset();
    setSearchParams({});
  };

  const selectService = (id: string) => {
    setServiceId(id);
    setTime(null);
    setSearchParams({ service: id }, { replace: true });
  };

  return (
    <div ref={topRef} className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 pb-24 pt-10 sm:px-8 sm:pt-12 lg:px-12">
      <div className="mb-10 text-center">
        <div className="mb-4 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-gold" />
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-dark">Online yozilish</span>
          <span className="h-px w-8 bg-gold" />
        </div>
        <h1 className="font-serif text-4xl leading-tight text-ink sm:text-5xl">Sizga qulay vaqtni tanlang</h1>
        <p className="mx-auto mt-4 max-w-xl text-[14px] leading-6 text-muted">
          To‘rt oddiy qadamda yozilishingizni tasdiqlang. Barcha ma’lumotlar demo maqsadida vaqtinchalik saqlanadi.
        </p>
      </div>

      {/* Bosqichlar */}
      <div className="mb-10 flex items-start justify-between gap-1">
        {steps.map((label, i) => (
          <div key={label} className="flex flex-1 flex-col items-center">
            <div className="flex w-full items-center">
              <span className="h-px flex-1 bg-transparent" />
              <button
                onClick={() => goTo(i)}
                disabled={i > step}
                aria-label={`${label} bosqichi`}
                className={cn(
                  'flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 text-[12px] font-bold transition-all sm:h-11 sm:w-11',
                  i === step && 'border-gold bg-gold text-white shadow-soft',
                  i < step && 'border-gold bg-white text-gold-dark hover:scale-105',
                  i > step && 'border-ink/10 bg-white text-muted',
                )}
              >
                {i < step ? <Check size={16} strokeWidth={3} /> : i + 1}
              </button>
              <span className={cn('h-px flex-1', i < steps.length - 1 && (i < step ? 'bg-gold' : 'bg-ink/10'))} />
            </div>
            <span className={cn('mt-3 hidden text-center text-[10px] font-bold uppercase tracking-[0.14em] sm:block', i === step ? 'text-ink' : 'text-muted')}>
              {label}
            </span>
            <span className={cn('mt-2 text-center text-[9px] font-bold uppercase tracking-wider sm:hidden', i === step ? 'text-ink' : 'text-muted')}>
              {label.split(' ')[0]}
            </span>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-ink/5 bg-white p-3.5 shadow-card sm:rounded-3xl sm:p-8 lg:p-10">
        {/* 1 — Xizmat */}
        {step === 0 && (
          <div className="animate-fadeUp">
            <h2 className="font-serif text-[22px] leading-tight text-ink sm:text-3xl">Qaysi xizmatni tanlaysiz?</h2>
            <p className="mt-1 text-[12px] leading-5 text-muted sm:mt-2 sm:text-[13px]">
              Xizmatni tanlaganingizdan keyin sana va vaqtni belgilaysiz.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-7 sm:gap-3 sm:grid-cols-2">
              {services.map((item) => (
                <button
                  key={item.id}
                  onClick={() => selectService(item.id)}
                  className={cn(
                    'relative flex w-full min-w-0 flex-col items-stretch gap-2 rounded-[14px] border p-2.5 text-left transition-all sm:flex-row sm:items-center sm:gap-4 sm:rounded-2xl sm:p-3',
                    serviceId === item.id
                      ? 'border-gold bg-cream/60 shadow-soft'
                      : 'border-ink/8 hover:border-gold/50 hover:bg-cream/30',
                  )}
                >
                  <SmartImage
                    src={item.imageUrl}
                    alt={item.title}
                    className="aspect-[5/4] w-full rounded-lg sm:aspect-auto sm:h-20 sm:w-20 sm:shrink-0 sm:rounded-xl"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block font-serif text-[14px] leading-tight text-ink sm:text-lg">
                      {item.title}
                    </span>
                    <span className="mt-0.5 hidden truncate text-[11px] text-muted sm:block">
                      {item.shortDescription}
                    </span>
                    <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] font-semibold text-gold-dark sm:mt-2 sm:gap-x-3 sm:text-[11px]">
                      <span>{formatPrice(item.price)}</span>
                      <span className="text-muted">· {item.durationMinutes} daqiqa</span>
                    </span>
                  </span>
                  <span className={cn(
                    'absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full border sm:static sm:h-7 sm:w-7',
                    serviceId === item.id ? 'border-gold bg-gold text-white' : 'border-ink/15 text-transparent',
                  )}>
                    <Check size={12} strokeWidth={3} className="sm:h-3.5 sm:w-3.5" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 2 — Sana va vaqt */}
        {step === 1 && (
          <div className="animate-fadeUp">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-2xl text-ink sm:text-3xl">Sana va vaqtni belgilang</h2>
                <p className="mt-2 text-[13px] text-muted">Siz tanlagan xizmat: <strong className="text-ink">{service?.title}</strong></p>
              </div>
              <button
                onClick={() => setStep(0)}
                className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gold-dark hover:text-ink"
              >
                <RotateCcw size={13} /> Xizmatni o‘zgartirish
              </button>
            </div>
            <div className="grid gap-5 lg:grid-cols-2">
              <Calendar
                value={dateKey}
                onChange={(key) => { setDateKey(key); setTime(null); }}
                services={services}
                workingDays={workingDays}
                bookings={bookings}
                blockedSlots={blockedSlots}
              />
              <TimeSlots
                dateKey={dateKey}
                service={service}
                workingDays={workingDays}
                bookings={bookings}
                blockedSlots={blockedSlots}
                value={time}
                onChange={setTime}
                loading={loading}
              />
            </div>
          </div>
        )}

        {/* 3 — Ma'lumotlar */}
        {step === 2 && (
          <div className="animate-fadeUp">
            <h2 className="font-serif text-2xl text-ink sm:text-3xl">Ma’lumotlaringizni kiriting</h2>
            <p className="mt-2 text-[13px] text-muted">Yozilishni tasdiqlash uchun ism va telefon raqamingiz kerak.</p>
            <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
              <form id="booking-details" onSubmit={(e) => { e.preventDefault(); nextFromDetails(); }} className="space-y-5" noValidate>
                <div>
                  <label htmlFor="customerName" className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-charcoal">
                    <User size={14} className="text-gold-dark" /> Ism va familiya
                  </label>
                  <input
                    id="customerName"
                    {...register('customerName')}
                    className={cn(inputClass, errors.customerName && 'border-red-400 focus:border-red-400')}
                    placeholder="Masalan, Malika Azizova"
                  />
                  {errors.customerName && <p className="mt-2 text-[12px] text-red-600">{errors.customerName.message}</p>}
                </div>
                <div>
                  <label htmlFor="customerPhone" className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-charcoal">
                    <Phone size={14} className="text-gold-dark" /> Telefon raqam
                  </label>
                  <Controller
                    name="customerPhone"
                    control={control}
                    render={({ field }) => (
                      <input
                        id="customerPhone"
                        name={field.name}
                        ref={field.ref}
                        value={field.value}
                        onBlur={field.onBlur}
                        onChange={(e) => field.onChange(formatPhone(e.target.value))}
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="+998 (90) 123-45-67"
                        className={cn(inputClass, errors.customerPhone && 'border-red-400 focus:border-red-400')}
                      />
                    )}
                  />
                  {errors.customerPhone && <p className="mt-2 text-[12px] text-red-600">{errors.customerPhone.message}</p>}
                </div>
                <div>
                  <label htmlFor="notes" className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-charcoal">
                    Qo‘shimcha izoh <span className="normal-case tracking-normal text-muted">(ixtiyoriy)</span>
                  </label>
                  <textarea
                    id="notes"
                    {...register('notes')}
                    rows={3}
                    placeholder="Terining holati yoki savollaringiz..."
                    className={cn(inputClass, 'resize-none')}
                  />
                  {errors.notes && <p className="mt-2 text-[12px] text-red-600">{errors.notes.message}</p>}
                </div>
              </form>

              <aside className="h-fit rounded-2xl bg-cream/70 p-6">
                <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-gold-dark">Yozilish xulosasi</p>
                <div className="space-y-4">
                  {[
                    { icon: Sparkles, value: service?.title ?? '—' },
                    { icon: CalendarDays, value: dateKey ? formatDateWithWeekday(dateKey) : '—' },
                    { icon: Clock3, value: time ? formatTimeLabel(time) : '—' },
                  ].map((row) => (
                    <div key={row.value} className="flex items-center gap-3">
                      <row.icon size={16} className="text-gold-dark" />
                      <span className="text-[13px] text-charcoal">{row.value}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex items-start gap-2 border-t border-ink/10 pt-5 text-[11px] leading-5 text-muted">
                  <ShieldCheck size={16} className="mt-0.5 shrink-0 text-gold-dark" />
                  Ma’lumotlaringiz faqat demo ko‘rsatish uchun ishlatiladi va sahifa yangilanganda tiklanadi.
                </div>
              </aside>
            </div>
          </div>
        )}

        {/* 4 — Tasdiqlash */}
        {step === 3 && (
          <div className="animate-fadeUp">
            <h2 className="font-serif text-2xl text-ink sm:text-3xl">Hammasini tekshirib chiqing</h2>
            <p className="mt-2 text-[13px] text-muted">Tasdiqlaganingizdan keyin yozilishingiz admin panelda ko‘rinadi.</p>
            <div className="mt-8 overflow-hidden rounded-2xl border border-ink/8">
              <div className="flex flex-col gap-4 border-b border-ink/5 bg-cream/60 p-6 sm:flex-row sm:items-center">
                <SmartImage src={service?.imageUrl ?? ''} alt={service?.title ?? ''} className="h-24 w-full shrink-0 rounded-xl sm:w-32" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-dark">Tanlangan xizmat</p>
                  <p className="mt-1 font-serif text-2xl text-ink">{service?.title}</p>
                  <p className="mt-1 text-[12px] text-muted">{service ? formatPrice(service.price) : ''} · {service?.durationMinutes} daqiqa</p>
                </div>
              </div>
              <div className="grid gap-x-8 gap-y-5 p-6 sm:grid-cols-2">
                {[
                  { icon: CalendarDays, label: 'Sana', value: dateKey ? formatDateWithWeekday(dateKey) : '—' },
                  { icon: Clock3, label: 'Vaqt', value: time ? formatTimeLabel(time) : '—' },
                  { icon: User, label: 'Mijoz', value: getValues('customerName') || '—' },
                  { icon: Phone, label: 'Telefon', value: getValues('customerPhone') || '—' },
                ].map((row) => (
                  <div key={row.label} className="flex items-start gap-3">
                    <row.icon size={16} className="mt-0.5 shrink-0 text-gold-dark" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">{row.label}</p>
                      <p className="mt-1 text-[13px] font-medium text-ink">{row.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-6 flex items-start gap-3 rounded-xl bg-gold/8 p-4 text-[12px] leading-6 text-charcoal">
              <Info size={17} className="mt-0.5 shrink-0 text-gold-dark" />
              Yozilish holati dastlab <strong className="mx-1">Kutilayotgan</strong> bo‘ladi. Admin tomonidan tasdiqlanishi mumkin.
            </div>
          </div>
        )}

        {/* Navigatsiya */}
        <div className="mt-8 flex flex-col gap-2.5 border-t border-ink/5 pt-6 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pt-7">
          <Button
            variant="ghost"
            className="w-full justify-center sm:w-auto"
            onClick={() => (step === 0 ? navigate('/services') : setStep(step - 1))}
          >
            <ArrowLeft size={16} /> {step === 0 ? 'Xizmatlarga qaytish' : 'Orqaga'}
          </Button>
          {step < 3 ? (
            <Button className="w-full justify-center sm:w-auto" onClick={handleNext}>
              Keyingi qadam <ArrowRight size={16} />
            </Button>
          ) : (
            <Button variant="gold" className="w-full justify-center sm:w-auto" onClick={confirm}>
              Yozilishni tasdiqlash <Check size={16} />
            </Button>
          )}
        </div>
      </div>

      <div className="mt-6 text-center text-[11px] text-muted">
        Demo rejim · hech qanday ma’lumot serverga yuborilmaydi
      </div>

      <SuccessModal
        booking={success}
        service={services.find((s) => s.id === success?.serviceId) ?? null}
        onClose={() => navigate('/')}
        onNew={resetWizard}
      />
    </div>
  );
}
