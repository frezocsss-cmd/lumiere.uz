import { ArrowDown, ArrowUpRight, Star } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/Button';

export function Hero() {
  const { business } = useApp();
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink">
      <img
        src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1920&q=85"
        alt="Professional kosmetologiya protsedurasi"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-70"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/55 to-ink/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/30" />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-28 pt-36 sm:px-8 sm:pb-32 lg:px-12 lg:pt-40">
        <div className="max-w-3xl">
          <div className="animate-fadeUp" style={{ animationDelay: '80ms' }}>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-gold" />
              <span className="text-[10px] font-bold uppercase tracking-[0.32em] text-gold-light sm:text-[11px]">
                Premium Beauty Studio · {business.city}
              </span>
            </div>
          </div>

          <h1
            className="animate-fadeUp font-serif text-[2.8rem] leading-[1.05] tracking-tight text-ivory sm:text-6xl lg:text-[5.4rem]"
            style={{ animationDelay: '180ms' }}
          >
            Go‘zalligingizga{' '}
            <span className="italic text-gold-light">professional</span>{' '}
            parvarish
          </h1>

          <p
            className="mt-7 max-w-xl animate-fadeUp text-[15px] leading-7 text-ivory/75 sm:text-base"
            style={{ animationDelay: '300ms' }}
          >
            Zamonaviy kosmetologiya, individual yondashuv va teringiz uchun professional parvarish.
          </p>

          <div className="mt-9 flex animate-fadeUp flex-col gap-3 sm:flex-row sm:items-center" style={{ animationDelay: '420ms' }}>
            <Button to="/services" variant="gold" size="lg">
              Xizmatlarni ko‘rish <ArrowUpRight size={16} />
            </Button>
            <Button to="/booking" variant="light" size="lg">
              Online yozilish
            </Button>
          </div>

          <div className="mt-12 flex animate-fadeUp flex-wrap items-center gap-x-8 gap-y-4" style={{ animationDelay: '540ms' }}>
            {[
              { value: '10+', label: 'yillik tajriba' },
              { value: '5 000+', label: 'mijoz' },
              { value: '4.9', label: 'o‘rtacha baho' },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <span className="font-serif text-3xl text-ivory">{stat.value}</span>
                <span className="max-w-[80px] text-[10px] uppercase leading-4 tracking-[0.14em] text-ivory/55">
                  {stat.label}
                </span>
              </div>
            ))}
            <div className="flex items-center gap-1.5 text-gold-light">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} fill="currentColor" />
              ))}
              <span className="ml-2 text-[10px] uppercase tracking-widest text-ivory/60">Demo ko‘rsatkichlar</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 hidden justify-center pb-6 sm:flex">
        <div className="flex flex-col items-center gap-2 text-ivory/60">
          <span className="text-[9px] uppercase tracking-[0.3em]">Pastga suring</span>
          <ArrowDown size={16} className="animate-bounce" />
        </div>
      </div>
    </section>
  );
}
