import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Clock3, ShieldCheck, Sparkles, ArrowUpRight, Phone } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatPrice } from '@/lib/utils';
import { SmartImage } from '@/components/ui/SmartImage';
import { Button } from '@/components/ui/Button';
import { ServiceCard } from '@/components/home/ServiceCard';
import { Reveal } from '@/components/ui/Reveal';

export function ServiceDetailPage() {
  const { id } = useParams();
  const { services, business } = useApp();
  const service = services.find((s) => s.id === id);

  if (!service) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
        <span className="font-serif text-6xl text-gold/40">404</span>
        <h1 className="mt-4 font-serif text-3xl text-ink">Xizmat topilmadi</h1>
        <p className="mt-3 text-sm text-muted">Bunday xizmat mavjud emas yoki o‘chirilgan.</p>
        <div className="mt-7"><Button to="/services">Barcha xizmatlar</Button></div>
      </div>
    );
  }

  const related = services.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <div className="bg-ivory pb-24">
      <div className="mx-auto w-full max-w-[1400px] px-4 pt-10 sm:px-8 lg:px-12">
        <Link to="/services" className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-muted transition hover:text-gold-dark">
          <ArrowLeft size={14} /> Xizmatlarga qaytish
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <Reveal>
            <SmartImage src={service.imageUrl} alt={service.title} className="aspect-[4/3] w-full rounded-[2rem] shadow-card" />
          </Reveal>

          <Reveal delay={100}>
            <div className="lg:pt-4">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gold/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-gold-dark">
                <Sparkles size={13} /> {service.category}
              </div>
              <h1 className="font-serif text-4xl leading-tight text-ink sm:text-5xl">{service.title}</h1>
              <p className="mt-5 text-[14px] leading-7 text-muted">{service.description}</p>

              <div className="mt-8">
                <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-gold-dark">Xizmat afzalliklari</p>
                <div className="space-y-3">
                  {service.benefits.map((benefit) => (
                    <div key={benefit} className="flex items-center gap-3 text-[13px] text-charcoal">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold/15 text-gold-dark"><Check size={13} strokeWidth={3} /></span>
                      {benefit}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <Reveal>
            <div className="rounded-2xl border border-ink/5 bg-white p-8 shadow-soft">
              <h2 className="font-serif text-2xl text-ink">Protsedura haqida</h2>
              <p className="mt-4 text-[14px] leading-7 text-muted">{service.description}</p>
              <p className="mt-4 text-[14px] leading-7 text-muted">
                Yozilishdan oldin terining holatini baholab, sizga mos keladigan parvarish rejasini taklif qilamiz.
                Barcha preparatlar sertifikatlangan va teri tipingizga mos tanlanadi.
              </p>
              <div className="mt-8 flex flex-wrap gap-6 border-t border-ink/5 pt-6">
                <div className="flex items-center gap-3">
                  <Clock3 size={18} className="text-gold-dark" />
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-muted">Davomiyligi</p>
                    <p className="text-sm font-semibold text-ink">{service.durationMinutes} daqiqa</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck size={18} className="text-gold-dark" />
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-muted">Kafolat</p>
                    <p className="text-sm font-semibold text-ink">Professional xizmat</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <aside className="h-fit rounded-2xl bg-ink p-8 text-ivory shadow-card lg:sticky lg:top-28">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-light">Xizmat narxi</p>
              <p className="mt-2 font-serif text-4xl">{formatPrice(service.price)}</p>
              <p className="mt-2 text-[12px] text-ivory/50">Demo narx · {service.durationMinutes} daqiqa</p>
              <div className="mt-7 space-y-3">
                <Button to={`/booking?service=${service.id}`} variant="gold" className="w-full">
                  Online yozilish <ArrowUpRight size={15} />
                </Button>
                <a
                  href={`tel:${business.phone}`}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-ivory/20 px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.1em] text-ivory transition hover:border-gold hover:text-gold"
                >
                  <Phone size={14} /> {business.phoneDisplay}
                </a>
              </div>
              <p className="mt-6 text-center text-[11px] leading-5 text-ivory/40">
                Savolingiz bormi? Telefon yoki ijtimoiy tarmoqlar orqali yozing.
              </p>
            </aside>
          </Reveal>
        </div>

        <div className="mt-20">
          <h2 className="font-serif text-3xl text-ink">Boshqa xizmatlar</h2>
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, i) => <ServiceCard key={item.id} service={item} index={i} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
