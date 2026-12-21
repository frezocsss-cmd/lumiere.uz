export function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex flex-col items-center gap-5">
        <div className="relative h-12 w-12">
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-gold/20 border-t-gold" />
        </div>
        <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-muted">Yuklanmoqda</p>
      </div>
    </div>
  );
}
