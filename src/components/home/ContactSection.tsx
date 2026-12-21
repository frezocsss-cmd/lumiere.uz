import { Phone, Instagram, Send, MapPin, Clock, Mail, ArrowUpRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

const contactIcons = [Phone, Instagram, Send, MapPin, Clock, Mail];

export function ContactSection() {
  const { business } = useApp();
  const items = [
    { icon: 0, label: 'Telefon', value: business.phoneDisplay, href: `tel:${business.phone}` },
    { icon: 1, label: 'Instagram', value: business.instagram, href: business.instagramUrl },
    { icon: 2, label: 'Telegram', value: business.telegram, href: business.telegramUrl },
    { icon: 3, label: 'Manzil', value: business.address, href: business.mapUrl },
    { icon: 4, label: 'Ish vaqti', value: business.workingHours },
    { icon: 5, label: 'Email', value: business.email, href: `mailto:${business.email}` },
  ];

  return (
    <section id="contact" className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid w-full max-w-[1400px] gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:px-12">
        <Reveal>
          <SectionHeading
            eyebrow="Aloqa"
            title="Siz bilan bog‘lanishdan xursandmiz"
            description="Savollaringiz bormi yoki yozilishni xohlaysizmi? Quyidagi ma’lumotlar orqali bizni toping."
          />
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {items.map((item) => {
              const Icon = contactIcons[item.icon];
              const content = (
                <>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-gold-dark transition group-hover:bg-gold group-hover:text-white">
                    <Icon size={17} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-muted">{item.label}</span>
                    <span className="mt-1 block text-[13px] leading-5 text-ink">{item.value}</span>
                  </span>
                </>
              );
              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="group flex items-start gap-4 rounded-2xl border border-ink/5 p-5 transition hover:-translate-y-1 hover:border-gold/40 hover:shadow-soft"
                >
                  {content}
                </a>
              ) : (
                <div key={item.label} className="group flex items-start gap-4 rounded-2xl border border-ink/5 p-5">
                  {content}
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative h-full min-h-[360px] overflow-hidden rounded-[2rem] bg-gradient-to-br from-cream via-sand/60 to-blush/40 p-8 shadow-card">
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage: 'linear-gradient(rgba(184,150,95,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(184,150,95,.18) 1px, transparent 1px)',
                backgroundSize: '42px 42px',
              }}
            />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-ink text-gold shadow-lux">
                <span className="absolute inset-0 animate-ping rounded-full bg-gold/20" />
                <MapPin size={26} />
              </div>
              <p className="font-serif text-3xl text-ink">{business.city}</p>
              <p className="mx-auto mt-2 max-w-[240px] text-[12px] leading-5 text-muted">{business.address}</p>
            </div>
            <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="rounded-full bg-white/70 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-gold-dark backdrop-blur">
                Demo manzil
              </span>
              <a
                href={business.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-ivory transition hover:bg-gold"
              >
                Xaritada ko‘rish <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
