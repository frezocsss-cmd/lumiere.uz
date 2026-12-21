import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Navigate, useNavigate } from 'react-router-dom';
import { LockKeyhole, Mail, ShieldCheck, ArrowRight, KeyRound, Eye, EyeOff } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { adminCredentials } from '@/data/mockData';
import { Button } from '@/components/ui/Button';
import { SmartImage } from '@/components/ui/SmartImage';

const schema = z.object({
  email: z.string().min(1, 'Email kiriting').email('To‘g‘ri email kiriting'),
  password: z.string().min(1, 'Parol kiriting'),
});
type FormValues = z.infer<typeof schema>;

export function AdminLoginPage() {
  const { isAdmin, login, showToast } = useApp();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const {
    register, handleSubmit, setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  });

  if (isAdmin) return <Navigate to="/admin" replace />;

  const onSubmit = (values: FormValues) => {
    if (login(values.email, values.password)) {
      showToast('Admin panelga xush kelibsiz');
      navigate('/admin');
    } else {
      setLoginError('Email yoki parol noto‘g‘ri. Demo ma’lumotlardan foydalaning.');
    }
  };

  const fillDemo = () => {
    setValue('email', adminCredentials.email, { shouldValidate: true });
    setValue('password', adminCredentials.password, { shouldValidate: true });
    setLoginError('');
    showToast('Demo ma’lumotlar kiritildi', 'info');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink p-3 sm:p-8">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl bg-ivory shadow-lux sm:rounded-3xl lg:grid-cols-2">
        <div className="relative hidden min-h-[520px] lg:block">
          <SmartImage
            src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1000&q=80"
            alt="Studio interyeri"
            className="absolute inset-0 h-full w-full"
            eager
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-10 text-ivory">
            <ShieldCheck size={26} className="mb-4 text-gold-light" />
            <p className="font-serif text-3xl leading-tight">LUMIÈRE<br />BEAUTY STUDIO</p>
            <p className="mt-3 text-[12px] text-ivory/60">Boshqaruv paneli · Demo versiya</p>
          </div>
        </div>

        <div className="min-w-0 p-5 sm:p-12">
          <div className="mb-6 flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] text-gold-dark sm:mb-8 sm:text-[10px] sm:tracking-[0.24em]">
            <LockKeyhole size={13} className="sm:h-3.5 sm:w-3.5" /> Admin kirish
          </div>
          <h1 className="font-serif text-3xl text-ink sm:text-4xl">Xush kelibsiz</h1>
          <p className="mt-2 text-[12px] leading-5 text-muted sm:mt-3 sm:text-[13px] sm:leading-6">
            Yozilishlarni boshqarish va ish jadvalini sozlash uchun tizimga kiring.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4 sm:mt-8 sm:space-y-5" noValidate>
            <div>
              <label className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-charcoal">
                <Mail size={14} className="text-gold-dark" /> Email
              </label>
              <input
                {...register('email')}
                type="email"
                autoComplete="username"
                placeholder="admin@lumiere.uz"
                className={`w-full rounded-xl border bg-white px-4 py-3.5 text-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/15 ${errors.email ? 'border-red-400' : 'border-ink/10'}`}
              />
              {errors.email && <p className="mt-2 text-[12px] text-red-600">{errors.email.message}</p>}
            </div>
            <div>
              <label className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-charcoal">
                <KeyRound size={14} className="text-gold-dark" /> Parol
              </label>
              <div className="relative">
                <input
                  {...register('password')}
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className={`w-full rounded-xl border bg-white px-4 py-3.5 pr-12 text-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/15 ${errors.password ? 'border-red-400' : 'border-ink/10'}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Parolni yashirish' : 'Parolni ko‘rsatish'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {errors.password && <p className="mt-2 text-[12px] text-red-600">{errors.password.message}</p>}
            </div>

            {loginError && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[12px] text-red-700">{loginError}</div>
            )}

            <Button type="submit" variant="primary" size="lg" className="w-full">
              Tizimga kirish <ArrowRight size={16} />
            </Button>
          </form>

          <div className="mt-7 rounded-2xl border border-gold/25 bg-cream/70 p-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold-dark">Demo kirish ma’lumotlari</p>
            <div className="mt-3 space-y-1.5 text-[12px] text-charcoal font-mono">
              <p>Email: <strong>{adminCredentials.email}</strong></p>
              <p>Parol: <strong>{adminCredentials.password}</strong></p>
            </div>
            <button onClick={fillDemo} className="mt-3 text-[11px] font-bold uppercase tracking-wider text-gold-dark hover:text-ink">
              Avtomatik kiritish →
            </button>
          </div>

          <p className="mt-6 text-center text-[11px] leading-5 text-muted">
            Bu frontend demo · haqiqiy autentifikatsiya yo‘q
          </p>
        </div>
      </div>
    </div>
  );
}
