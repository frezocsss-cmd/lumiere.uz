import { Link } from 'react-router-dom';
import { Instagram, Send, MapPin, Clock, Phone, ArrowUpRight, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Logo } from './Logo';

export function Footer() {
  const { business, services } = useApp();

  return (
    <footer className="relative overflow-hidden bg-ink text-ivory">
      <div className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-blush/10 blur-3xl" />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-8 pt-16 sm:px-8 lg:px-12 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo light />
            <p className="mt-6 max-w-xs font-serif text-2xl leading-snug text-ivory/90">
              {business.tagline}
            </p>
            <p className="mt-4 max-w-sm text-[13px] leading-6 text-ivory/50">
              Zamonaviy kosmetologiya, individual yondashuv va teringiz uchun professional parvarish.
            </p>
            <div className="mt-6 flex gap-3">
              <a href={business.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 text-ivory/70 transition hover:border-gold hover:text-gold">
                <Instagram size={17} />
              </a>
              <a href={business.telegramUrl} target="_blank" rel="noreferrer" aria-label="Telegram" className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 text-ivory/70 transition hover:border-gold hover:text-gold">
                <Send size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold">Sahifalar</h4>
            <ul className="mt-6 space-y-3 text-[13px] text-ivory/60">
              {[
                ['Bosh sahifa', '/'],
                ['Xizmatlar', '/services'],
                ['Mutaxassis haqida', '/about'],
                ['Online yozilish', '/booking'],
                ['Aloqa', '/contact'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="inline-flex items-center gap-1 transition hover:text-gold">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold">Xizmatlar</h4>
            <ul className="mt-6 space-y-3 text-[13px] text-ivory/60">
              {services.slice(0, 5).map((s) => (
                <li key={s.id}>
                  <Link to={`/services/${s.id}`} className="transition hover:text-gold">{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold">Aloqa</h4>
            <ul className="mt-6 space-y-4 text-[13px] text-ivory/65">
              <li className="flex gap-3">
                <Phone size={16} className="mt-0.5 shrink-0 text-gold" />
                <a href={`tel:${business.phone}`} className="hover:text-ivory">{business.phoneDisplay}</a>
              </li>
              <li className="flex gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
                <span>{business.address}</span>
              </li>
              <li className="flex gap-3">
                <Clock size={16} className="mt-0.5 shrink-0 text-gold" />
                <span>{business.workingHours}</span>
              </li>
              <li className="flex gap-3">
                <Instagram size={16} className="mt-0.5 shrink-0 text-gold" />
                <span>{business.instagram}</span>
              </li>
            </ul>
            <a
              href={business.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-gold hover:text-ivory"
            >
              Xaritada ko‘rish <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ivory/10 pt-6 text-[11px] text-ivory/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {business.businessName}. Demo loyiha.</p>
          <div className="flex flex-wrap items-center gap-5">
            <span className="inline-flex items-center gap-2">
              <Sparkles size={13} className="text-gold" /> Frontend demo · ma’lumotlar vaqtinchalik
            </span>
            <Link to="/admin/login" className="transition hover:text-gold">Admin panel</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
