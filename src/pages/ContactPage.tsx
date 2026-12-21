import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { ContactSection } from '@/components/home/ContactSection';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/utils';

const faqs = [
  { q: 'Yozilish qanday amalga oshiriladi?', a: 'Online yozilish sahifasida xizmat, sana va qulay vaqtni tanlab, ism hamda telefon raqamingizni kiritasiz. Yozilish dastlab "Kutilayotgan" holatda bo‘ladi.' },
  { q: 'Yozilishni o‘zgartirish yoki bekor qilish mumkinmi?', a: 'Ha. Telefon yoki ijtimoiy tarmoqlar orqali biz bilan bog‘laning, jadvalga mos holda vaqtni o‘zgartirib beramiz.' },
  { q: 'Protseduraga qanday tayyorlanish kerak?', a: 'Maxsus tayyorgarlik talab qilinmaydi. Teri tozalash protseduralaridan oldin kosmetika surtmagan holda kelish tavsiya etiladi.' },
  { q: 'Narxlar qanchalik tez-tez o‘zgaradi?', a: 'Narxlar demo maqsadida ko‘rsatilgan. Real loyihada ularni mos ma’lumotlar bilan almashtirish mumkin.' },
];

export function ContactPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="bg-ivory pb-24">
      <section className="relative overflow-hidden bg-ink py-20 text-ivory sm:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(184,150,95,0.18),transparent_45%)]" />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-gold" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-light">Aloqa</span>
          </div>
          <h1 className="font-serif text-5xl leading-tight sm:text-6xl">Biz bilan bog‘laning</h1>
          <p className="mt-6 max-w-xl text-[15px] leading-7 text-ivory/65">
            Savol bormi yoki yozilishni xohlaysizmi? Quyidagi ma’lumotlar orqali bizni toping.
          </p>
        </div>
      </section>

      <ContactSection />

      <section className="py-20 sm:py-24">
        <div className="mx-auto grid w-full max-w-[1400px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-12">
          <Reveal>
            <SectionHeading eyebrow="Ko‘p so‘raladigan savollar" title="Bilishga arziydi" />
            <p className="mt-6 text-[13px] leading-6 text-muted">
              Boshqa savolingiz bormi? Ijtimoiy tarmoqlar yoki telefon orqali yozing — albatta javob beramiz.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button to="/booking">Online yozilish</Button>
              <a
                href="https://t.me"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-[12px] font-semibold uppercase tracking-wider text-ink transition hover:border-gold hover:text-gold-dark"
              >
                <MessageCircle size={15} /> Telegram
              </a>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="space-y-3">
              {faqs.map((item, i) => (
                <div key={item.q} className="overflow-hidden rounded-2xl border border-ink/5 bg-white shadow-soft">
                  <button
                    onClick={() => setOpen(open === i ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-[14px] font-semibold text-ink">{item.q}</span>
                    <ChevronDown size={18} className={cn('shrink-0 text-gold-dark transition-transform duration-300', open === i && 'rotate-180')} />
                  </button>
                  <div className={cn('grid transition-all duration-300', open === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}>
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 text-[13px] leading-6 text-muted">{item.a}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
