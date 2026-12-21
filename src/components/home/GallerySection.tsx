import { useState } from 'react';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Modal } from '@/components/ui/Modal';
import { SmartImage } from '@/components/ui/SmartImage';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/utils';

export function GallerySection() {
  const { gallery } = useApp();
  const [active, setActive] = useState<number | null>(null);
  const current = active !== null ? gallery[active] : null;

  const move = (direction: number) => {
    if (active === null) return;
    setActive((active + direction + gallery.length) % gallery.length);
  };

  return (
    <section className="bg-cream py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-12">
          <SectionHeading
            eyebrow="Galereya"
            title="Go‘zallik makoni"
            description="Studiyamiz muhiti, protseduralar va parvarish lahzalari."
            center
          />
        </Reveal>

        <div className="grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:gap-4 md:grid-cols-4">
          {gallery.map((item, i) => (
            <Reveal key={item.id} delay={i * 50} className={cn(item.span && 'row-span-2')}>
              <button
                onClick={() => setActive(i)}
                className="group relative h-full w-full overflow-hidden rounded-2xl text-left"
                aria-label={`${item.title} rasmini kattalashtirish`}
              >
                <SmartImage
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-full w-full"
                  imgClassName="group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute bottom-4 left-4 right-4 translate-y-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-gold-light">{item.category}</p>
                  <p className="font-serif text-xl text-ivory">{item.title}</p>
                </div>
                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-ink opacity-0 transition group-hover:opacity-100">
                  <Expand size={14} />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Modal open={active !== null} onClose={() => setActive(null)} className="max-w-3xl bg-transparent shadow-none">
        {current && (
          <div className="overflow-hidden rounded-3xl bg-ink">
            <div className="relative h-[45vh] min-h-[280px] sm:h-[60vh]">
              <img src={current.imageUrl} alt={current.title} className="h-full w-full object-cover" />
              <button
                onClick={() => move(-1)}
                aria-label="Oldingi rasm"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ink/50 text-ivory backdrop-blur transition hover:bg-ink sm:left-5"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => move(1)}
                aria-label="Keyingi rasm"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ink/50 text-ivory backdrop-blur transition hover:bg-ink sm:right-5"
              >
                <ChevronRight size={20} />
              </button>
            </div>
            <div className="flex items-center justify-between px-6 py-5 text-ivory">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-gold">{current.category}</p>
                <p className="font-serif text-2xl">{current.title}</p>
              </div>
              <span className="text-xs text-ivory/50">{(active ?? 0) + 1} / {gallery.length}</span>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
