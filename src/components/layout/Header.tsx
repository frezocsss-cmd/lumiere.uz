import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Logo } from './Logo';

const navLinks = [
  { label: 'Bosh sahifa', to: '/' },
  { label: 'Xizmatlar', to: '/services' },
  { label: 'Mutaxassis', to: '/about' },
  { label: 'Online yozilish', to: '/booking' },
  { label: 'Aloqa', to: '/contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { business } = useApp();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const transparent = pathname === '/' && !scrolled && !menuOpen;

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          transparent
            ? 'bg-transparent py-5'
            : 'border-b border-ink/5 bg-ivory/95 py-3 shadow-soft backdrop-blur-xl',
        )}
      >
        <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <div className={cn('transition-colors duration-500', transparent && 'text-ivory')}>
            <Logo light={transparent} />
          </div>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative py-2 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors',
                    transparent
                      ? isActive
                        ? 'text-ivory'
                        : 'text-ivory/75 hover:text-ivory'
                      : isActive
                        ? 'text-gold-dark'
                        : 'text-charcoal hover:text-gold-dark',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={cn(
                        'absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-300',
                        isActive ? 'w-full' : 'w-0',
                      )}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <a
              href={`tel:${business.phone}`}
              className={cn(
                'text-[12px] font-semibold tracking-wide transition',
                transparent ? 'text-ivory/80 hover:text-ivory' : 'text-charcoal hover:text-gold-dark',
              )}
            >
              {business.phoneDisplay}
            </a>
            <Button to="/booking" size="sm" variant={transparent ? 'light' : 'primary'}>
              Yozilish <ArrowUpRight size={14} />
            </Button>
          </div>

          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Menyu ochish"
            className={cn(
              'flex h-11 w-11 items-center justify-center rounded-full border transition lg:hidden',
              transparent ? 'border-ivory/40 text-ivory' : 'border-ink/10 text-ink',
            )}
          >
            <Menu size={20} />
          </button>
        </div>
      </header>

      {/* Mobil menyu */}
      <div className={cn('fixed inset-0 z-[60] lg:hidden', menuOpen ? 'pointer-events-auto' : 'pointer-events-none')}>
        <div
          className={cn('absolute inset-0 bg-ink/60 backdrop-blur-sm transition-opacity duration-300', menuOpen ? 'opacity-100' : 'opacity-0')}
          onClick={() => setMenuOpen(false)}
        />
        <div
          className={cn(
            'absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-ivory px-7 py-6 shadow-lux transition-transform duration-500',
            menuOpen ? 'translate-x-0' : 'translate-x-full',
          )}
        >
          <div className="flex items-center justify-between">
            <Logo />
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Menyu yopish"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-ink/5 text-ink transition hover:bg-ink/10"
            >
              <X size={19} />
            </button>
          </div>

          <nav className="mt-12 flex flex-col gap-1">
            {navLinks.map((link, i) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'flex items-center justify-between border-b border-ink/5 py-4 font-serif text-2xl transition-all',
                    isActive ? 'text-gold-dark' : 'text-ink hover:pl-2',
                  )
                }
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                {link.label}
                <ArrowUpRight size={17} className="text-gold" />
              </NavLink>
            ))}
          </nav>

          <div className="mt-auto space-y-4 pb-4">
            <div className="rounded-2xl bg-cream p-5">
              <div className="mb-2 flex items-center gap-2 text-gold-dark">
                <Sparkles size={15} />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Premium parvarish</span>
              </div>
              <p className="font-serif text-lg text-ink">Your beauty. Your confidence.</p>
            </div>
            <Button to="/booking" variant="gold" className="w-full">
              Online yozilish
            </Button>
            <Link to="/admin/login" className="block text-center text-[11px] uppercase tracking-[0.2em] text-muted hover:text-gold-dark">
              Admin panel
            </Link>
            <a href={`tel:${business.phone}`} className="block text-center text-sm text-charcoal">
              {business.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
