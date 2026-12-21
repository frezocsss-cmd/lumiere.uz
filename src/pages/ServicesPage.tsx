import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { ServiceCard } from '@/components/home/ServiceCard';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/utils';

export function ServicesPage() {
  const { services } = useApp();
  const categories = ['Hammasi', ...Array.from(new Set(services.map((s) => s.category)))];
  const [active, setActive] = useState('Hammasi');
  const visible = active === 'Hammasi' ? services : services.filter((s) => s.category === active);

  return (
    <div className="bg-ivory pb-24">
      <section className="relative overflow-hidden bg-ink py-20 text-ivory sm:py-28">
        <img
          src="https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1600&q=80"
          alt="Skincare mahsulotlari"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/40" />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-gold" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-light">Xizmatlar</span>
          </div>
          <h1 className="max-w-3xl font-serif text-5xl leading-tight sm:text-6xl">
            Teringizga mos <span className="italic text-gold-light">professional</span> parvarish
          </h1>
          <p className="mt-6 max-w-xl text-[15px] leading-7 text-ivory/65">
            Har bir xizmat individual yondashuv, sertifikatlangan preparatlar va zamonaviy usullar bilan amalga oshiriladi.
          </p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1400px] px-4 pt-12 sm:px-8 lg:px-12">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActive(category)}
              className={cn(
                'rounded-full border px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] transition-all',
                active === category
                  ? 'border-ink bg-ink text-ivory shadow-soft'
                  : 'border-ink/10 text-charcoal hover:border-gold hover:text-gold-dark',
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-2.5 sm:mt-10 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((service, i) => <ServiceCard key={service.id} service={service} index={i} />)}
        </div>

        {visible.length === 0 && (
          <div className="py-20 text-center text-muted">Bu toifada xizmat yo‘q.</div>
        )}
      </div>
    </div>
  );
}
