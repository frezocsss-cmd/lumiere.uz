import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, CalendarCheck2, SlidersHorizontal, ExternalLink,
  LogOut, Menu, X, RotateCcw, ShieldCheck,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/layout/Logo';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';

const links = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/bookings', label: 'Yozilishlar', icon: CalendarCheck2, end: false },
  { to: '/admin/schedule', label: 'Ish jadvali', icon: SlidersHorizontal, end: false },
];

export function AdminLayout() {
  const { logout, resetDemo, bookings } = useApp();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const pendingCount = bookings.filter((b) => b.status === 'pending').length;

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setMenuOpen(false);
      setResetOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [menuOpen]);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const sidebar = (
    <div className="flex h-full flex-col overflow-y-auto bg-ink px-4 py-6 text-ivory sm:px-5 sm:py-7">
      <div className="px-1"><Logo light /></div>
      <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-gold-light">
        <ShieldCheck size={12} /> Admin panel · Demo
      </div>

      <nav className="mt-10 space-y-1.5">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              cn(
                'flex items-center justify-between rounded-xl px-4 py-3.5 text-[12px] font-semibold transition-all',
                isActive ? 'bg-gold text-white shadow-soft' : 'text-ivory/60 hover:bg-white/5 hover:text-ivory',
              )
            }
          >
            {({ isActive }) => (
              <>
                <span className="flex items-center gap-3">
                  <link.icon size={17} /> {link.label}
                </span>
                {link.to === '/admin/bookings' && pendingCount > 0 && (
                  <span className={cn('rounded-full px-2 py-0.5 text-[10px]', isActive ? 'bg-white/25' : 'bg-gold/20 text-gold-light')}>
                    {pendingCount}
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto space-y-4">
        <div className="rounded-2xl border border-ivory/10 p-4">
          <p className="text-[10px] uppercase tracking-[0.16em] text-ivory/40">Tizim holati</p>
          <p className="mt-2 flex items-center gap-2 text-[12px] text-ivory/80">
            <span className="h-2 w-2 rounded-full bg-emerald-400" /> Demo rejim faol
          </p>
          <p className="mt-1 text-[10px] leading-4 text-ivory/35">Ma’lumotlar sahifa yangilanganda tiklanadi.</p>
        </div>
        <Link to="/" className="flex items-center gap-3 rounded-xl px-4 py-2 text-[12px] text-ivory/60 hover:text-ivory">
          <ExternalLink size={16} /> Saytga qaytish
        </Link>
        <button
          onClick={() => { setMenuOpen(false); setResetOpen(true); }}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-2 text-[12px] text-ivory/60 transition hover:text-gold-light"
        >
          <RotateCcw size={16} /> Demo ma’lumotlarni tiklash
        </button>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-2 text-[12px] text-ivory/60 transition hover:text-red-300"
        >
          <LogOut size={16} /> Chiqish
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F4F0]">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 lg:block">{sidebar}</aside>

      <div className="min-w-0 lg:pl-64">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-2 border-b border-ink/5 bg-white/90 px-4 backdrop-blur-xl sm:h-16 sm:px-8">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Menyu"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-ink/10 text-ink transition hover:border-gold hover:text-gold-dark lg:hidden"
            >
              <Menu size={18} />
            </button>
            <div className="min-w-0">
              <p className="truncate text-[9px] font-bold uppercase tracking-[0.16em] text-gold-dark sm:text-[10px] sm:tracking-[0.2em]">LUMIÈRE</p>
              <p className="truncate text-[10px] text-muted sm:text-[11px]">Boshqaruv paneli</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <span className="hidden rounded-full bg-amber-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-700 sm:inline-block">
              Frontend demo
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-ink font-serif text-sm text-gold-light sm:h-9 sm:w-9">A</div>
          </div>
        </header>
        <div className="min-w-0 p-3.5 pb-8 sm:p-8"><Outlet /></div>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
          <div className="absolute inset-y-0 left-0 flex w-[min(86vw,18rem)] animate-slideIn flex-col overflow-hidden shadow-lux">
            <button onClick={() => setMenuOpen(false)} aria-label="Yopish" className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-ivory transition hover:bg-white/20">
              <X size={17} />
            </button>
            {sidebar}
          </div>
        </div>
      )}

      <ConfirmDialog
        open={resetOpen}
        title="Demo ma’lumotlarni tiklash?"
        description="Barcha yozilishlar, jadval o‘zgarishlari va band qilingan vaqtlar boshlang‘ich holatga qaytadi. Admin panelga kirish ham bekor qilinadi."
        confirmLabel="Ha, tiklash"
        onCancel={() => setResetOpen(false)}
        onConfirm={() => { resetDemo(); setResetOpen(false); navigate('/admin/login'); }}
      />

    </div>
  );
}
