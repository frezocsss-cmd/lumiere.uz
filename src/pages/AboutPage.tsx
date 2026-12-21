import { Award, HeartHandshake, Sparkles, Microscope, ArrowUpRight, Check } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { SmartImage } from '@/components/ui/SmartImage';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

const values = [
  { icon: HeartHandshake, title: 'Individual yondashuv', text: 'Har bir mijozning terisi va ehtiyojlari alohida o‘rganiladi.' },
  { icon: Microscope, title: 'Zamonaviy texnologiyalar', text: 'Faqat isbotlangan usullar va sertifikatlangan preparatlar.' },
  { icon: Award, title: 'Professional xizmat', text: 'Yillar davomida shakllangan tajriba va doimiy o‘qitish.' },
  { icon: Sparkles, title: 'Estetika va qulaylik', text: 'Tinch muhit, chiroyli interyer va yoqimli muomala.' },
];

export function AboutPage() {
  const { specialist, business } = useApp();
  return (
    <div className="bg-ivory pb-24">
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid w-full max-w-[1400px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12">
          <Reveal>
            <div className="relative">
              <SmartImage src={specialist.imageUrl} alt={specialist.name} className="aspect-[4/5] w-full rounded-[2rem] shadow-card" />
              <div className="absolute -bottom-6 -right-3 w-48 overflow-hidden rounded-2xl border-4 border-white shadow-lux sm:-right-8">
                <SmartImage src={specialist.detailImageUrl} alt="Ish jarayoni" className="aspect-square w-full" />
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-dark">Biz haqimizda</span>
            </div>
            <h1 className="font-serif text-4xl leading-tight text-ink sm:text-5xl">
              Go‘zallik — bu <span className="italic text-gold-dark">sizga</span> qaratilgan e’tibor
            </h1>
            <p className="mt-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-gold-dark">
              {specialist.name} · {specialist.role}
            </p>
            <div className="mt-6 space-y-4 text-[14px] leading-7 text-muted">
              {specialist.bio.map((p) => <p key={p}>{p}</p>)}
            </div>
            <div className="mt-8 flex flex-wrap gap-8 border-t border-ink/5 pt-7">
              {specialist.facts.map((fact) => (
                <div key={fact.label}>
                  <p className="font-serif text-3xl text-ink">{fact.value}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-muted">{fact.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-gold-dark">
              Demo mutaxassis profili
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <Reveal><SectionHeading eyebrow="Bizning qadriyatlar" title="Nima uchun bizni tanlaysiz?" center /></Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((item, i) => (
              <Reveal key={item.title} delay={i * 70}>
                <div className="h-full rounded-2xl border border-ink/5 bg-white p-7 shadow-soft transition hover:-translate-y-1 hover:shadow-card">
                  <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-cream text-gold-dark">
                    <item.icon size={21} />
                  </span>
                  <h3 className="font-serif text-xl text-ink">{item.title}</h3>
                  <p className="mt-3 text-[13px] leading-6 text-muted">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 text-ivory sm:py-20">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center justify-between gap-8 px-5 sm:flex-row sm:px-8 lg:px-12">
          <Reveal>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-light">Boshlash vaqti keldi</p>
            <h2 className="mt-3 max-w-xl font-serif text-3xl leading-tight sm:text-4xl">
              Sizning parvarishingiz bizning mutaxassislikimiz
            </h2>
          </Reveal>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button to="/booking" variant="gold" size="lg">Online yozilish <ArrowUpRight size={16} /></Button>
            <Button to="/contact" variant="outline" size="lg" className="border-ivory/20 text-ivory hover:border-gold hover:text-gold-light">
              Aloqa
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <p className="text-[13px] text-muted">
            {business.businessName} · {business.address}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-4 text-[11px] text-gold-dark">
            {specialist.skills.map((s) => (
              <span key={s} className="inline-flex items-center gap-1.5"><Check size={12} /> {s}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
