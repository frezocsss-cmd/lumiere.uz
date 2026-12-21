import { Check, Award, ArrowUpRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SmartImage } from '@/components/ui/SmartImage';
import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';

export function AboutSection() {
  const { specialist } = useApp();
  return (
    <section id="about" className="overflow-hidden bg-white py-20 sm:py-28 lg:py-32">
      <div className="mx-auto grid w-full max-w-[1400px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12">
        <Reveal>
          <div className="relative mx-auto max-w-lg lg:mx-0">
            <SmartImage
              src={specialist.imageUrl}
              alt={specialist.name}
              className="aspect-[4/5] w-full rounded-[2rem] shadow-card"
            />
            <div className="absolute -bottom-8 -right-3 hidden w-44 overflow-hidden rounded-2xl border-4 border-white shadow-lux sm:block lg:-right-8">
              <SmartImage src={specialist.detailImageUrl} alt="Kosmetolog ish jarayoni" className="aspect-square w-full" />
            </div>
            <div className="absolute -left-3 bottom-8 rounded-2xl bg-ink px-6 py-5 text-ivory shadow-lux sm:-left-8">
              <Award size={20} className="mb-2 text-gold-light" />
              <p className="font-serif text-3xl leading-none">{specialist.experience}</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-ivory/60">Tajriba</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <SectionHeading eyebrow="Mutaxassis haqida" title="Sizning go‘zalligingiz — mening ishim" />
          <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
            {specialist.name} · Demo profil
          </p>
          <div className="mt-6 space-y-4 text-[14px] leading-7 text-muted">
            {specialist.bio.map((p) => <p key={p}>{p}</p>)}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4">
            {specialist.skills.map((skill) => (
              <div key={skill} className="flex items-start gap-2.5 text-[13px] text-charcoal">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-dark">
                  <Check size={12} strokeWidth={3} />
                </span>
                {skill}
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-8 border-t border-ink/5 pt-8">
            {specialist.facts.map((fact) => (
              <div key={fact.label}>
                <p className="font-serif text-3xl text-ink">{fact.value}</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-muted">{fact.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button to="/about">Batafsil ma’lumot <ArrowUpRight size={15} /></Button>
            <Button to="/booking" variant="outline">Yozilish</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
