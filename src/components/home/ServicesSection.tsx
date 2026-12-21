import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { ServiceCard } from './ServiceCard';

export function ServicesSection() {
  const { services } = useApp();
  return (
    <section id="services" className="bg-ivory py-20 sm:py-28 lg:py-32">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Bizning xizmatlar"
              title="Teringiz uchun eng yaxshisi"
              description="Har bir protsedura individual yondashuv va professionallik bilan amalga oshiriladi."
            />
            <Link
              to="/services"
              className="group inline-flex shrink-0 items-center gap-2 border-b border-gold pb-1 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-dark transition hover:text-ink"
            >
              Barcha xizmatlar <ArrowUpRight size={15} className="transition group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-2.5 sm:mt-14 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>

        <Reveal className="mt-14 text-center">
          <p className="mb-5 text-sm text-muted">O‘zingizga mos xizmatni topolmadinizmi? Birgalikda tanlaymiz.</p>
          <Button to="/booking" variant="outline">Maslahat uchun yozilish</Button>
        </Reveal>
      </div>
    </section>
  );
}
