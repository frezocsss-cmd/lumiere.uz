import { Star, Quote, Info } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { getInitials } from '@/lib/utils';

export function TestimonialsSection() {
  const { testimonials } = useApp();
  return (
    <section className="bg-ivory py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-12">
          <SectionHeading
            eyebrow="Mijozlar fikri"
            title="Sizning ishonchingiz — bizning natija"
            description="Quyidagi sharhlar demo maqsadida yaratilgan bo‘lib, haqiqiy mijoz fikri emas."
            center
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, i) => (
            <Reveal key={item.id} delay={i * 80}>
              <article className="flex h-full flex-col rounded-2xl border border-ink/5 bg-white p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-card">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-gold">
                    {Array.from({ length: item.rating }).map((_, s) => (
                      <Star key={s} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-gold/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-gold-dark">
                    <Info size={10} /> Demo sharh
                  </span>
                </div>
                <Quote size={28} className="mt-6 text-gold/30" />
                <p className="mt-2 flex-1 font-serif text-xl leading-relaxed text-charcoal">“{item.text}”</p>
                <div className="mt-7 flex items-center gap-3 border-t border-ink/5 pt-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cream font-serif text-sm text-gold-dark">
                    {item.initials || getInitials(item.name)}
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold text-ink">{item.name}</p>
                    <p className="text-[11px] text-muted">{item.service}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
