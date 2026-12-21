import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Hero } from '@/components/home/Hero';
import { ServicesSection } from '@/components/home/ServicesSection';
import { AboutSection } from '@/components/home/AboutSection';
import { GallerySection } from '@/components/home/GallerySection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { ContactSection } from '@/components/home/ContactSection';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

export function HomePage() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <AboutSection />
      <GallerySection />
      <TestimonialsSection />
      <ContactSection />

      <section className="relative overflow-hidden bg-cream py-20 text-center sm:py-24">
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-blush/20 blur-3xl" />
        <Reveal className="relative mx-auto max-w-2xl px-5">
          <Sparkles size={24} className="mx-auto mb-5 text-gold-dark" />
          <h2 className="font-serif text-4xl leading-tight text-ink sm:text-5xl">
            Sizning eng yaxshi ko‘rinishingiz — bugundan boshlanadi
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-[14px] leading-7 text-muted">
            O‘zingizga vaqt ajrating. Professional parvarish va individual yondashuv sizni kutmoqda.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button to="/booking" variant="gold" size="lg">Online yozilish <ArrowUpRight size={16} /></Button>
            <Button to="/services" variant="outline" size="lg">Xizmatlarni ko‘rish</Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
