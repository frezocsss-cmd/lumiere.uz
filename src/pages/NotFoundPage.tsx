import { Button } from '@/components/ui/Button';

export function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <span className="font-serif text-7xl text-gold/30">404</span>
      <h1 className="mt-4 font-serif text-4xl text-ink">Sahifa topilmadi</h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-muted">
        Ko‘rinadigan manzil mavjud emas. Bosh sahifaga qaytib, kerakli bo‘limni tanlang.
      </p>
      <div className="mt-8"><Button to="/">Bosh sahifaga</Button></div>
    </div>
  );
}
